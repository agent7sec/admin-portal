import simpleRestProvider from 'ra-data-simple-rest';
import { fetchAuthSession } from 'aws-amplify/auth';
import { fetchUtils, type DataProvider } from 'react-admin';

const httpClient = async (url: string, options: fetchUtils.Options = {}) => {
  if (!options.headers) {
    options.headers = new Headers({ Accept: 'application/json' });
  }
  try {
    // Get current auth session with tokens
    const session = await fetchAuthSession();
    const token = session.tokens?.idToken?.toString();
    
    if (token) {
      (options.headers as Headers).set('Authorization', `Bearer ${token}`);
    }
  } catch (e) {
    // No current session, continue without token (e.g., for public endpoints or login)
    console.warn('No current user session, proceeding without Authorization header.');
  }
  return fetchUtils.fetchJson(url, options);
};

const baseDataProvider = simpleRestProvider(import.meta.env.VITE_APP_API_URL || 'http://localhost:3000', httpClient);

export const dataProvider: DataProvider = {
  ...baseDataProvider,
  update: (resource, params) => {
    if (resource === 'analyses' && params.data.status === 'approved') {
      const url = `${import.meta.env.VITE_APP_API_URL || 'http://localhost:3000'}/analyses/${params.id}/approve`;
      return httpClient(url, {
        method: 'POST',
        body: JSON.stringify({ approvalNote: params.data.approvalNote }),
      }).then(({ json }) => ({ data: json }));
    }
    if (resource === 'analyses' && params.data.status === 'rejected') {
      const url = `${import.meta.env.VITE_APP_API_URL || 'http://localhost:3000'}/analyses/${params.id}/reject`;
      return httpClient(url, {
        method: 'POST',
        body: JSON.stringify({ rejectionReason: params.data.rejectionReason }),
      }).then(({ json }) => ({ data: json }));
    }
    return baseDataProvider.update(resource, params);
  },
  updateMany: (resource, params) => {
    if (resource === 'analyses' && params.data.status === 'approved') {
      // For bulk approve, we'll call the approve endpoint for each selected ID
      return Promise.all(params.ids.map(id => {
        const url = `${import.meta.env.VITE_APP_API_URL || 'http://localhost:3000'}/analyses/${id}/approve`;
        return httpClient(url, {
          method: 'POST',
          body: JSON.stringify({ approvalNote: params.data.approvalNote }),
        });
      })).then(responses => ({ data: responses.map(res => res.json.id) }));
    }
    return baseDataProvider.updateMany(resource, params);
  }
};
