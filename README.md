# Elastic Sea# Elastic Search
- run docker-compose -f docker-compose.yaml up -d

## Service Structure with Repository Contract and DTOs

### Key Guidelines

1. **Service Interacts Only with the Repository Contract**:
   - The service calls the methods of the repository interface, never the implementation directly.
   - The service never accesses or manipulates entities directly.

2. **DTOs for Input and Output**:
   - The service uses DTOs to receive data from the consumer and send results back.

3. **Clear Interface Between Modules**:
   - Each layer consumes only the interfaces of other layers, never concrete classes.

#### Benefits:

1. **Complete Decoupling**:
   - Each module depends only on interfaces (contracts) of other modules.

2. **Modularity**:
   - Changes to the database or entities do not affect the service.

3. **Reusability and Testability**:
   - DTOs and repository contracts can be easily mocked in tests.

## Estrutura de Serviço com Contrato de Repositório e DTOs

### Diretrizes Principais

1. **Serviço Interage Apenas com o Contrato de Repositório**:
   - O serviço chama os métodos da interface do repositório, nunca a implementação diretamente.
   - O serviço nunca acessa ou manipula entidades diretamente.

2. **DTOs para Entrada e Saída**:
   - O serviço utiliza DTOs para receber dados do consumidor e enviar resultados de volta.

3. **Interface Clara entre Módulos**:
   - Cada camada consome apenas as interfaces de outras camadas, nunca classes concretas.

#### Benefícios:

1. **Desacoplamento Total**:
  - Cada módulo depende apenas de interfaces (contratos) de outros módulos.

2. **Modularidade**:
  - Mudanças no banco de dados ou nas entidades não afetam o serviço.

3. **Reuso e Testabilidade:**:
  - DTOs e contratos de repositório podem ser facilmente mockados em testes.

---



## Accrss test

- run docker ps

CONTAINER ID   IMAGE                                                  COMMAND                  CREATED          STATUS          PORTS                                                                                  NAMES
b713df3bb63f   docker.elastic.co/elasticsearch/elasticsearch:7.17.2   "/bin/tini -- /usr/l…"   20 minutes ago   Up 20 minutes   0.0.0.0:9200->9200/tcp, :::9200->9200/tcp, 0.0.0.0:9300->9300/tcp, :::9300->9300/tcp   elasticsearch

=> Check Cluster Health?

curl -X GET "http://localhost:9200/_cluster/health?pretty"


lester@dt100:~/Documents/repositories/azure/Medical-SAS-BackEnd/medical-sas-api$ curl -X GET "http://localhost:9200/_cluster/health?pretty"
{
  "cluster_name" : "docker-cluster",
  "status" : "green",
  "timed_out" : false,
  "number_of_nodes" : 1,
  "number_of_data_nodes" : 1,
  "active_primary_shards" : 3,
  "active_shards" : 3,
  "relocating_shards" : 0,
  "initializing_shards" : 0,
  "unassigned_shards" : 0,
  "delayed_unassigned_shards" : 0,
  "number_of_pending_tasks" : 0,
  "number_of_in_flight_fetch" : 0,
  "task_max_waiting_in_queue_millis" : 0,
  "active_shards_percent_as_number" : 100.0
}

lester@dt100:~/Documents/repositories/azure/Medical-SAS-BackEnd/medical-sas-api$ curl -X PUT "http://localhost:9200/first-index"
{"acknowledged":true,"shards_acknowledged":true,"index":"first-index"}lester@dt100:~/Documents/repositories/azure/Medical-SAS-BackEnd/medical-sas-api$ curl -X POST "http://localhostcurl -X POST "http://localhost:9200/my-index/_doc/1" -H 'Content-Type: application/json' -d '
{
  "name": "John Doe",
  "age": 30
}'
{"_index":"my-index","_type":"_doc","_id":"1","_version":1,"result":"created","_shards":{"total":2,"successful":1,"failed":0},"_seq_no":0,"_primary_term":1}lester@dt100:~/Documents/repositories/azure/Medical-SAS-BackEnd/medical-sas-api$ curl -X POST "http://localhost:9200/my-indexcurl -X POST "http://localhost:9200/first-index/_doc/1" -H 'Content-Type: application/json' -d '
{
  "name": "John Doe",
  "age": 30
}'
{"_index":"first-index","_type":"_doc","_id":"1","_version":1,"result":"created","_shards":{"total":2,"successful":1,"failed":0},"_seq_no":0,"_primary_term":1}lester@dt100:~/Documents/repositories/azure/Medical-SAS-BackEnd/medical-sas-api$ curl -X GET "http://localhost:9200/my-indcurl -X GET "http://localhost:9200/my-index/_search?q=name:John&pretty"
{
  "took" : 14,
  "timed_out" : false,
  "_shards" : {
    "total" : 1,
    "successful" : 1,
    "skipped" : 0,
    "failed" : 0
  },
  "hits" : {
    "total" : {
      "value" : 1,
      "relation" : "eq"
    },
    "max_score" : 0.2876821,
    "hits" : [
      {
        "_index" : "my-index",
        "_type" : "_doc",
        "_id" : "1",
        "_score" : 0.2876821,
        "_source" : {
          "name" : "John Doe",
          "age" : 30
        }
      }
    ]
  }
}

### Documentation for local webhooks from Sreipe: https://docs.stripe.com/stripe-cli?install-method=apt

### Command to generate backup from Postgres on Render

![image](https://github.com/user-attachments/assets/29217d8d-3521-4ca4-a60c-4164e3f812a8)

### Command to restore dump into container

![image](https://github.com/user-attachments/assets/cf2d0bac-2f59-48ee-9347-40ac0a3c835a)

### Documentation links:
https://docs.stripe.com/api?lang=curl
https://docs.stripe.com/billing/quickstart?lang=go&client=react

### how work Go connection with Supabase:

``go
package main

import (
	"context"
	"log"
	"os"
	"github.com/jackc/pgx/v5"
)

func main() {
	conn, err := pgx.Connect(context.Background(), os.Getenv("DATABASE_URL"))
	if err != nil {
		log.Fatalf("Failed to connect to the database: %v", err)
	}
	defer conn.Close(context.Background())

	// Example query to test connection
	var version string
	if err := conn.QueryRow(context.Background(), "SELECT version()").Scan(&version); err != nil {
		log.Fatalf("Query failed: %v", err)
	}

	log.Println("Connected to:", version)
}
´´go


### 🔒 Current Security Design
### 1.Swagger UI Protection

Basic Authentication enforced via middleware

Requires valid client_id and secret (environment variables)

Returns 401 Unauthorized with WWW-Authenticate header for invalid attempts

### 2. Production API Safeguards

Additional middleware layers block unauthorized clients

Whitelist approach for known hospital/clinic developers

Manual credential distribution process

### 3. Inherent Protections

Attackers would need to:

Discover documentation URL

Obtain valid credentials

Bypass IP restrictions (if implemented)

## 🚀 Future Expansion Design (SaaS Model)




![Image](https://github.com/user-attachments/assets/f76707bd-bb76-4d1c-b04f-3dfdb09769d9) 

![Image](https://github.com/user-attachments/assets/e079a030-67bb-4fb1-a9db-b52cbcc73f76)

## 🔑 Multi-Tier Access Control

#### 1. Tier 1: Basic Documentation Access

        *   Hospital-specific credentials
        *   View-only mode for API specs

###  2.  Tier 2: Testing Environment Access

      *   API key + OAuth2
      *   Mock endpoints
      *   Request throttling

###  3. Tier 3: Production Access
     *   JWT with partner identification
     *   Audit logging
     *   Dynamic rate limiting

![Image](https://github.com/user-attachments/assets/9672fd66-cbb0-4c73-af17-796d5bdc99cd)


![Image](https://github.com/user-attachments/assets/61dc6170-dc36-407a-9392-72e40ac5b373)


![Image](https://github.com/user-attachments/assets/9dcfbae0-dee4-47ae-bc83-99801b7fe8f1)


### Alarm wirkflow from Patient bedroom

<img width="572" height="368" alt="image" src="https://github.com/user-attachments/assets/2b89645b-069d-43fc-a19f-7a2b60803705" />







