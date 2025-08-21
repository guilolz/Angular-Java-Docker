# Use uma imagem base oficial do OpenJDK para Java 17
FROM openjdk:17-jdk-slim

# Define o diretório de trabalho dentro do contêiner
WORKDIR /app

# Copia o arquivo JAR do seu projeto para o contêiner
# Certifique-se de que o nome do JAR corresponda ao que é gerado pelo seu build Maven
# Geralmente é target/<nome-do-artefato>-<versao>.jar
# Você pode verificar o nome exato no pom.xml ou após o build
COPY target/*.jar app.jar

# Expõe a porta em que a aplicação Spring Boot será executada
EXPOSE 8080

# Comando para executar a aplicação Spring Boot
ENTRYPOINT ["java", "-jar", "app.jar"]

