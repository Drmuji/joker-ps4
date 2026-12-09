@echo off
cd /d "%~dp0"
title EMX Tweaks PS4 Host
python serve_emx.py
if errorlevel 1 (
  echo.
  echo Python could not start. Make sure Python is installed and available on PATH.
  pause
)
