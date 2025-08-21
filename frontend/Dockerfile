# --- STAGE 1: Build da aplicação Angular ---
FROM node:20-alpine as build

WORKDIR /app

# Copia package.json e package-lock.json para instalar dependências
COPY package.json package-lock.json ./
RUN npm install

# Copia o restante do código da aplicação
COPY . .

# Constrói a aplicação Angular para produção
# O --output-path deve corresponder ao caminho de saída configurado no angular.json (geralmente dist/<nome-do-projeto>)
# Substitua 'todo-angular-app' pelo nome do seu projeto Angular (geralmente o nome da pasta raiz do Angular)
# ou verifique o nome exato em angular.json -> projects -> [seu-projeto] -> architect -> build -> options -> outputPath
RUN npm run build --project=projeto-angular --configuration=production


# --- STAGE 2: Servir a aplicação com Nginx ---
FROM nginx:alpine

# Copia a configuração padrão do Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copia os arquivos estáticos gerados do estágio de build para o Nginx
# O caminho de origem deve corresponder ao outputPath do estágio de build
COPY --from=build /app/dist/projeto-angular /usr/share/nginx/html


# Expõe a porta 80 (padrão do Nginx)
EXPOSE 80

# Comando para iniciar o Nginx
CMD ["nginx", "-g", "daemon off;"]
