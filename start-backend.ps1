$root = Get-Location

# Set Java 21 Environment
$env:JAVA_HOME = "C:\Users\pc\.jdks\corretto-21.0.6"
$env:Path = "$env:JAVA_HOME\bin;$env:Path"

Write-Host "Using Java version:"
java -version

Write-Host "Stopping any existing Java processes to free up ports..."
Stop-Process -Name "java" -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2

Write-Host "Starting Eureka Server..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\eureka-server'; ./mvnw clean spring-boot:run"
Start-Sleep -Seconds 15

Write-Host "Starting Config Server..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\config-server'; ./mvnw clean spring-boot:run"
Start-Sleep -Seconds 20

Write-Host "Starting User Service..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\user-service'; ./mvnw clean spring-boot:run"
Start-Sleep -Seconds 10

Write-Host "Starting Cours Service..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\cours-service'; ./mvnw clean spring-boot:run"
Start-Sleep -Seconds 10

Write-Host "Starting Inscription Service..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\inscription-service'; ./mvnw clean spring-boot:run"
Start-Sleep -Seconds 10

Write-Host "Starting Statistique Service..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\statistique-service'; ./mvnw clean spring-boot:run"
Start-Sleep -Seconds 10

Write-Host "Starting API Gateway..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\api-gateway'; ./mvnw clean spring-boot:run"

Write-Host "All services launch commands issued. Please wait for them to fully start."
