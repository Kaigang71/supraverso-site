@echo off
chcp 65001 >nul
setlocal

set "PASTA_CLIMA=%~dp0"
if "%PASTA_CLIMA:~-1%"=="\" set "PASTA_CLIMA=%PASTA_CLIMA:~0,-1%"
set "PY_SCRIPT=%PASTA_CLIMA%\tudo_dentro_clima.py"
set "ORIGEM_SITE=F:\server\htdocs\meusite"

echo ============================================================
echo  COPIANDO TUDO PARA DENTRO DE CLIMA
echo ============================================================
echo Origem       : "%ORIGEM_SITE%"
echo Destino final: "%PASTA_CLIMA%"
echo.

if not exist "%PY_SCRIPT%" (
    echo [ERRO] Nao encontrado: "%PY_SCRIPT%"
    pause
    exit /b 1
)

where python >nul 2>&1
if %errorlevel% equ 0 (
    python -u "%PY_SCRIPT%" "%ORIGEM_SITE%" "%PASTA_CLIMA%"
    goto :fim
)

where py >nul 2>&1
if %errorlevel% equ 0 (
    py -3 -u "%PY_SCRIPT%" "%ORIGEM_SITE%" "%PASTA_CLIMA%"
    goto :fim
)

echo [ERRO] Python nao encontrado no PATH.
pause
exit /b 1

:fim
echo.
if %errorlevel% neq 0 (
    echo [ERRO] Encerrado com codigo %errorlevel%.
) else (
    echo [CONCLUIDO] Tudo ficou dentro de "%PASTA_CLIMA%".
)
pause
endlocal