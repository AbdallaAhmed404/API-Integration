const { fetchDMSData } = require("./services/dmsService");
const { translateToMaximo } = require("./services/translator");
const { sendToMaximo } = require("./services/maximoService");

async function main() {
  try {
    // Step 1: اسحب الداتا من DMS
    const dmsData = await fetchDMSData();
    console.log("✅ DMS Data fetched:", dmsData);

    // Step 2: اعمل translation
    const translatedData = dmsData.map(translateToMaximo);

    // Step 3: ابعت لكل Maximo
    for (const data of translatedData) {
      const result = await sendToMaximo(data);
      console.log("📤 Sent to Maximo:", result);
    }

    console.log("🎉 Integration finished successfully!");
  } catch (error) {
    console.error("❌ Error in integration:", error.message);
  }
}

main();
