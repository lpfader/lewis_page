import React from "react";
import logo from "../assets/Lewis_Fader_logo.png";
console.log("Deploy test:", Date.now());

export default function Main() {
  return (
    <div
      style={{
        padding: "40px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
      }}
    >
      <img
        src={logo}
        alt="Lewis Fader"
        style={{ height: "200px" }}
      />

<a
  href="https://lpfader.github.io/seo-maxxing/"
  style={{
    marginTop: "20px",
    color: "#1C515A",
    fontSize: "20px",
    textDecoration: "none",
    transition: "color 0.3s ease, transform 0.3s ease"
  }}
  onMouseOver={(e) => {
    e.currentTarget.style.color = "#0E2A30";
    e.currentTarget.style.transform = "translateY(-3px)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.color = "#1C515A";
    e.currentTarget.style.transform = "translateY(0)";
  }}
>
  My full guide to maximizing SEO
</a>
      <a
        href="https://app.swaggerhub.com/apis/mcmaster-9ce/lewis-bookstore-api/1.0.0"
   style={{
    marginTop: "20px",
    color: "#1C515A",
    fontSize: "20px",
    textDecoration: "none",
    transition: "color 0.3s ease, transform 0.3s ease"
  }}
  onMouseOver={(e) => {
    e.currentTarget.style.color = "#0E2A30";
    e.currentTarget.style.transform = "translateY(-3px)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.color = "#1C515A";
    e.currentTarget.style.transform = "translateY(0)";
        }}
      >
        RESTful API I created for the McMaster Full-stack developer program
      </a>
<a
  href="#/sundays"
  style={{
    marginTop: "20px",
    color: "#1C515A",
    fontSize: "20px",
    textDecoration: "none",
    transition: "color 0.3s ease, transform 0.3s ease"
  }}
  onMouseOver={(e) => {
    e.currentTarget.style.color = "#0E2A30";
    e.currentTarget.style.transform = "translateY(-3px)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.color = "#1C515A";
    e.currentTarget.style.transform = "translateY(0)";
  }}
>
Sunday Activities
</a>  
<a
  href="#/mpbsdp"
  style={{
    marginTop: "20px",
    color: "#1C515A",
    fontSize: "20px",
    textDecoration: "none",
    transition: "color 0.3s ease, transform 0.3s ease"
  }}
  onMouseOver={(e) => {
    e.currentTarget.style.color = "#0E2A30";
    e.currentTarget.style.transform = "translateY(-3px)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.color = "#1C515A";
    e.currentTarget.style.transform = "translateY(0)";
  }}
>
Accessibility Review for MPBSDP on Ontario.ca
</a>  
<a
  href="#/pshop"
  style={{
    marginTop: "20px",
    color: "#1C515A",
    fontSize: "20px",
    textDecoration: "none",
    transition: "color 0.3s ease, transform 0.3s ease"
  }}
  onMouseOver={(e) => {
    e.currentTarget.style.color = "#0E2A30";
    e.currentTarget.style.transform = "translateY(-3px)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.color = "#1C515A";
    e.currentTarget.style.transform = "translateY(0)";
  }}
>
Photoshop Projects
</a>
     <a
  href="#/35mm"
  style={{
    marginTop: "20px",
    color: "#1C515A",
    fontSize: "20px",
    textDecoration: "none",
    transition: "color 0.3s ease, transform 0.3s ease"
  }}
  onMouseOver={(e) => {
    e.currentTarget.style.color = "#0E2A30";
    e.currentTarget.style.transform = "translateY(-3px)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.color = "#1C515A";
    e.currentTarget.style.transform = "translateY(0)";
  }}
>
  35mm Film Collection
</a>
<a
        href="#/120mm"
  style={{
    marginTop: "20px",
    color: "#1C515A",
    fontSize: "20px",
    textDecoration: "none",
    transition: "color 0.3s ease, transform 0.3s ease"
  }}
  onMouseOver={(e) => {
    e.currentTarget.style.color = "#0E2A30";
    e.currentTarget.style.transform = "translateY(-3px)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.color = "#1C515A";
    e.currentTarget.style.transform = "translateY(0)";        }}
      >
        120mm Film Collection
      </a>

<a
  href="https://lpfader.github.io/lewis_vue_page/#/"
  style={{
    marginTop: "20px",
    color: "#1C515A",
    fontSize: "20px",
    textDecoration: "none",
    transition: "color 0.3s ease, transform 0.3s ease"
  }}
  onMouseOver={(e) => {
    e.currentTarget.style.color = "#0E2A30";
    e.currentTarget.style.transform = "translateY(-3px)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.color = "#1C515A";
    e.currentTarget.style.transform = "translateY(0)";
  }}
>
My Vue project</a>  
<a
  href={`${import.meta.env.BASE_URL}computer-chronicles-guests.html`}
  target="_blank"
  rel="noopener noreferrer"
  style={{
    marginTop: "20px",
    color: "#1C515A",
    fontSize: "20px",
    textDecoration: "none",
    transition: "color 0.3s ease, transform 0.3s ease"
  }}
  onMouseOver={(e) => {
    e.currentTarget.style.color = "#0E2A30";
    e.currentTarget.style.transform = "translateY(-3px)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.color = "#1C515A";
    e.currentTarget.style.transform = "translateY(0)";
  }}
>
  Computer Chronicles: The Guest List
</a>

<a
  href="https://github.com/lpfader/curl_lookup"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    marginTop: "20px",
    color: "#1C515A",
    fontSize: "20px",
    textDecoration: "none",
    textAlign: "center",
    maxWidth: "600px",
    transition: "color 0.3s ease, transform 0.3s ease"
  }}
  onMouseOver={(e) => {
    e.currentTarget.style.color = "#0E2A30";
    e.currentTarget.style.transform = "translateY(-3px)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.color = "#1C515A";
    e.currentTarget.style.transform = "translateY(0)";
  }}
>
  You can download my curl lookup tool from GitHub. It is a simple tool that allows you to look up the curl command for a given URL. I got a little annoyed entering the command in a terminal. It could easily be a page but I don't want to force Render into my projects. It'll tell you about the site and give you a headsup on what CMS is used.
</a>

      <div
  style={{
    marginTop: "60px",
    width: "100%",
    maxWidth: "400px",
    textAlign: "center",
    opacity: 0.7
  }}
>
  <div
    style={{
      height: "1px",
      backgroundColor: "#ccc",
      marginBottom: "20px"
    }}
  />

  <p
    style={{
      color: "#555",
      fontSize: "15px",
      lineHeight: "1.5",
      margin: 0
    }}
  >
    This site was created by me using React and Visual Basic.
  </p>
</div>
    </div>
    
  );
}
