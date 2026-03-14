import boto3
import uuid
import time
import json

dynamodb = boto3.client('dynamodb', endpoint_url='http://localhost:4566', region_name='us-east-1')

def add_analysis(status):
    aid = str(uuid.uuid4())
    dynamodb.put_item(
        TableName='analyses',
        Item={
            'PK': {'S': 'USER#user123'},
            'SK': {'S': f'ANALYSIS#{aid}'},
            'analysisId': {'S': aid},
            'tenantId': {'S': 'tenant-777'},
            'userId': {'S': 'user123'},
            's3Key': {'S': f'uploads/{aid}.zip'},
            'fileName': {'S': 'super-vulnerable-app.zip'},
            'status': {'S': status},
            'sfnTaskToken': {'S': 'dummy-token'},
            'createdAt': {'S': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime())},
            'updatedAt': {'S': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime())},
        }
    )
    print(f"Added {aid} ({status})")

add_analysis('PENDING_APPROVAL')
add_analysis('ANALYZING')
add_analysis('COMPLETED')

