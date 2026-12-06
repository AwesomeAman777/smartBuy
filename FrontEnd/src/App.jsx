import  { useState } from "react";
import Navbar from "./components/Navbar";
import HeroContent from "./components/HeroContent";
import ImageDropzone from "./components/ImageDropZone";
import HelpButton from "./components/HelpButton";
import { ProductPriceComparison } from "./components/ProductPriceComparison";
import MainAdvisorComponent from "./components/MainAdvisorComponete";

export default function App() {
  const [selectedFile, setSelectedFile] = useState(null);

  const handleImageSelect = (file) => {
    setSelectedFile(file);
    if (file) {
      // Trigger your product search / price comparison pipeline here
      console.log("Selected image for search:", file);
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#f8f9f8]">
      <Navbar
        savedCount={0}
        onSavedClick={() => console.log("Open saved items")}
        onSignInClick={() => console.log("Open sign in modal")}
      />

      {/* Hero Section with Warm Peach-to-Sage Gradient */}
      <main className="flex-3 flex flex-col">
        <section
          className="flex-1 flex items-center py-10 sm:py-14 lg:py-20 px-4 sm:px-6 lg:px-10"
          style={{
            background:
              "radial-gradient(circle at 12% 20%, #f5c9b3 0%, rgba(245, 201, 179, 0.45) 38%, transparent 68%), linear-gradient(125deg, #f7d9c8 0%, #f5e6dc 48%, #dce5dc 100%)",
          }}
        >
          <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <HeroContent />
            </div>

            <div className="lg:col-span-6">
              <ImageDropzone onImageSelect={handleImageSelect} />
            </div>
          </div>
        </section>
        <section>
                <ProductPriceComparison />
        </section>
        <section>
          <MainAdvisorComponent/>
        </section>
      
       
              
      </main>
  
        




      <HelpButton onClick={() => console.log(selectedFile)} />
        
    </div>
  );
}