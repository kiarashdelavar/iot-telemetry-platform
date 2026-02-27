# 1. Start with a lightweight version of Python
FROM python:3.11-slim

# 2. Set the folder where our code will live inside the container
WORKDIR /app

# 3. Copy our requirements file into the container
COPY requirements.txt .

# 4. Install the Python tools
RUN pip install --no-cache-dir -r requirements.txt

# 5. Copy the rest of our backend code into the container
COPY . .

# 6. Expose the port so our frontend can talk to it
EXPOSE 8000

# 7. The command to start the server when the container turns on
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]