from flask import Flask, request, jsonify, render_template
import json
import logic
import os
import logging
import sys

# --------------------------
# Configuration
# --------------------------
flask_env = os.environ.get("FLASK_ENV", "development")
secret_key = os.environ.get("SECRET_KEY", "dev_secret_key")  # Only for local/dev fallback

app = Flask(__name__)
app.secret_key = secret_key

logging.basicConfig(level=logging.INFO, format='%(asctime)s [%(levelname)s] %(message)s')
logging.info(f"FLASK_ENV = {flask_env}")

if flask_env == "production":
    logging.info("Running in production mode")
else:
    logging.info("Running in development mode")

# --------------------------
# Load Product Data
# --------------------------

# with open("woolies_cata.json", "r") as f1:
#         woolies_products = json.load(f1)
# with open("coles_cata.json", "r") as f2:
#         coles_products = json.load(f2)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

with open(os.path.join(BASE_DIR, "woolies_cata.json"), "r") as f1:
    woolies_products = json.load(f1)

with open(os.path.join(BASE_DIR, "coles_cata.json"), "r") as f2:
    coles_products = json.load(f2)


all_products = woolies_products + coles_products

# --------------------------
# Routes
# --------------------------

@app.get("/") #decorator. registers index() as the fn to run when someone visits "/" path.
def index():  #"/" is mapped to index()
    return render_template("index.html",  all_products=all_products) #send back the html, and other variables for the html

@app.route('/search')
def noraml_search():
    query = request.args.get("value", "") #default to "" if nothing is entered
    logging.info(f"Search query received: {query}")
    output = logic.search_list(all_products, query)
    return render_template("index.html", title="Poo-Opoly", all_products=output, query=query)

@app.route('/my-shopping-list')
def show_shopping_list():
    return render_template("myshoppinglist.html")

@app.route('/my-search-lists')
def show_search_lists():
     return render_template("mySearchLists.html")

@app.route('/my-list-search')
def show_compound_search():
     list_name = request.args.get("list")
     list_contents = request.args.get("contents")
     output = logic.compound_search(list_contents, all_products)
     return render_template("index.html",  all_products=output, query= f"My List: {list_name}")

@app.route('/table-refresh', methods=['POST']) #this route is dumb but neccessary due to the inflexibility of updating html without a library like react
def refresh_table():                           #need to use post to send the data to the server, then send it back to client
    data_json = request.form.get('data')
    table_data = json.loads(data_json)
    return render_template("index.html",  all_products=table_data)

# --------------------------
# Main Entry Point
# --------------------------

if __name__ == "__main__":
    logging.info("Starting Flask app locally...")

    # if flask_env == "production" and sys.platform.startswith("win"):
    #     from waitress import serve
    #     serve(app, host="0.0.0.0", port=5000)
    # else:
    #     app.run(debug=(flask_env != "production"), host="0.0.0.0", port=5000)

    app.run(debug=True, host="0.0.0.0", port=5000) #this is only for development and is a security risk!
    app.run()


