from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)
app.secret_key="shahu58"

@app.route("/", methods=["GET","POST"])
def login():
    if request.method=="POST":
        password=request.form.get("password")

        if password=="shahu58":
            return redirect(url_for("home"))

    return render_template("login.html")

@app.route("/home")
def home():
    return render_template("index.html")

if __name__=="__main__":
    app.run(host="0.0.0.0",port=5000,debug=True)