from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

import os
@app.route("/journey")
def journey():

    print("CURRENT TEMPLATE:")
    print(os.path.abspath("templates/journey.html"))

    return render_template("journey.html")


@app.route("/proposal")
def proposal():

    print("CURRENT TEMPLATE:")
    print(os.path.abspath("templates/proposal.html"))

    return render_template("proposal.html")
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
