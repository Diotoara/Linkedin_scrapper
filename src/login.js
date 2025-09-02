// login.js
const { Builder, By, until } = require("selenium-webdriver");
const axios = require("axios");    // ✅ Import axios
const fs = require("fs");          // ✅ Import fs
const path = require("path");   

async function login() {
  const driver = await new Builder().forBrowser("chrome").build();

  try {
    await driver.get("https://www.linkedin.com/login");
    // await driver.wait(until.elementLocated(By.id("login_field")), 5000);

    // Enter username
    console.log("link open")
    await driver.findElement(By.name("session_key")).sendKeys("diohustles@gmail.com");
    console.log("email done")
    // Enter password
    await driver.findElement(By.name("session_password")).sendKeys("potatochips");
    console.log("password done")

    // Click login button
    await driver.findElement(By.className("btn__primary--large")).click();

    // Wait for the homepage to load
    await driver.wait(until.urlContains("linkedin.com"), 5000);

    console.log("✅ Logged in successfully!");
    // await driver.sleep(5000);
//------------------------------------------login done--------------
    //image load

    await driver.sleep(2000)
    await driver.get("https://www.linkedin.com/in/alicewang2023/");
    console.log("got site")
    await driver.sleep(5000)
    const imageElement = await driver.findElement(By.className("qNKhNVMFbSrHPhiAimJsXdqhPeClfrYagd"));
    console.log(imageElement)
    console.log("got image")    

    
    await driver.sleep(3000);
    const imageUrl = await imageElement.getAttribute("src");
    console.log("got img url")
    // const imageUrl2 = "https://media.licdn.com/dms/image/v2/D5635AQF54zF-XHvFBA/profile-framedphoto-shrink_400_400/B56ZhSgFi2HQAc-/0/1753730800203?e=1757430000&v=beta&t=xsRhROeHzWxcF4qfq7TEbvxMvogHihDGFsu1WCEGCcY"
    console.log("Image URL:", imageUrl);

    // Download the image
    const response = await axios({
      url: imageUrl,
      method: "GET",
      responseType: "arraybuffer",
    });

    const folder = path.join(process.cwd(), "images");
    if (!fs.existsSync(folder)) {
      fs.mkdirSync(folder);
    }

    const filePath = path.join(folder, "profile_picture.jpg");
    fs.writeFileSync(filePath, response.data);

    console.log(`✅ Image saved at: ${filePath}`);



  } catch (error) {
    console.error("❌ Login failed:", error);
  } finally {
    await driver.sleep(5000);
    await driver.quit();
  }
}

login();



// import { Builder, Browser, By, Key, until } from 'selenium-webdriver';
// async function example() {
//     let driver = await new Builder().forBrowser(Browser.CHROME).build();
//     try {
//         await driver.get('https://www.google.com/ncr');
//         await driver.findElement(By.name('q')).sendKeys('webdriver', Key.RETURN);
//         await driver.wait(until.titleIs('webdriver - Google Search'), 1000);
//     }
//     finally {
//         await driver.quit();
//     }
// };
