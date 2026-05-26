# Use uma imagem oficial do Node.js como base (versão específica para evitar problemas de compatibilidade)
FROM node:20

# Define o diretório de trabalho dentro do contêiner
WORKDIR /app

# Copia o arquivo de dependências para o diretório de trabalho
COPY package.json package-lock.json ./

# Instala as dependências
RUN npm install

# Copia todos os arquivos do diretório atual para o diretório de trabalho
COPY . .
ENV APP_PORT="" \
    APP_ENV="" \
    JWT_SECRET="" \
    CLIENT_ID_1="" \
    SECRET_1="" \
    NEXT_PUBLIC_API_BASE_URL="" \
    MEDICAL_APP_API002_BASE_URL="" \
    AUTH_API_URL="" \
    NEXT_PUBLIC_MEDICAL_USERS_LOGIN_ENDPOINT="" \
    MEDICAL_APP_STRIPEUSA="" \
    MEDICAL_APP_API003_BASE_URL="" 


# Verifica se o TypeScript está configurado corretamente
RUN npm run lint

# Compila o código TypeScript
RUN npm run build

# Expõe a porta em que o servidor Next.js estará em execução (por padrão, a porta 3000)
EXPOSE 3000

# Inicia o servidor Next.js
CMD ["npm", "start"]
