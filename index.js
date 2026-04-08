import inquirer from "inquirer";
import qr from "qr-image";
import fs from "fs";

inquirer
  .prompt([
    {
      type: "input",
      name: "url",
      message: "Enter the URL you want to turn into a QR code:",
    },
  ])
  .then((answers) => {
    const url = answers.url;
    const qrCodeImage = qr.image(url, { type: "png" });
    qrCodeImage.pipe(fs.createWriteStream("qrcode.png"));
    fs.writeFileSync("url.txt", url);
    console.log("QR code generated and URL saved to url.txt");
  })
  .catch((error) => {
    console.error("Error:", error);
  });
