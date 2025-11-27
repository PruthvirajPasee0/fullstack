@echo off
REM Import SQL file using MySQL command line
REM Replace these variables with your actual MySQL credentials

SET DB_HOST=localhost
SET DB_USER=root
SET DB_PASSWORD=
SET DB_NAME=buqmyidt_pets24x7
SET SQL_FILE=buqmyidt_pets24x7.sql

echo Dropping existing database if it exists...
mysql -h %DB_HOST% -u %DB_USER% -p%DB_PASSWORD% -e "DROP DATABASE IF EXISTS %DB_NAME%;"

echo Creating fresh database...
mysql -h %DB_HOST% -u %DB_USER% -p%DB_PASSWORD% -e "CREATE DATABASE %DB_NAME%;"

echo Importing %SQL_FILE% into database %DB_NAME%...
echo This may take a few minutes for large files...
echo.

mysql -h %DB_HOST% -u %DB_USER% -p%DB_PASSWORD% --max_allowed_packet=512M %DB_NAME% < %SQL_FILE%

IF %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo Import completed successfully!
    echo ========================================
) ELSE (
    echo.
    echo ========================================
    echo Import failed with error code %ERRORLEVEL%
    echo ========================================
)

pause
