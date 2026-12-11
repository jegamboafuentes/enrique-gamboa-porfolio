import { Download, Mail, Github, Linkedin, BookOpen } from 'lucide-react';

export function ResumeSection() {
  return (
    <div className="space-y-8 max-w-4xl animate-in fade-in duration-500 text-green-500">
      <div>
        <h2 className="text-xl font-bold text-white mb-4">--- SUMMARY ---</h2>
        <p className="leading-relaxed text-green-400">
          Based in Boston, MA. Results-driven Senior Data Engineer and Enterprise Data / Integration Architect with over 12 years of experience designing and scaling secure, cloud-native data warehouses, ETL/ELT pipelines, and enterprise integrations across biotech, healthcare, and financial services. Proven ability to lead cloud data platform transformations across Azure, AWS, and GCP, including transitioning enterprise data warehouses from Microsoft Azure Synapse to Microsoft Fabric. Experienced in MuleSoft and Dell Boomi integrations, company-wide Workato implementation and administration, and Microsoft Copilot Studio agents connected to data warehouse APIs in FDA-regulated and HIPAA environments. Holds a Master&apos;s in Data Science, supporting analytics and practical AI-enabled automation. Passionate about secure, reliable data infrastructure that enables business decision-making and cross-functional innovation.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-1 space-y-8">
          <div>
            <a 
              href="/assets/aistudio/Enrique_Gamboa_Resume_V6_f73bffb6.pdf" 
              download="Enrique_Gamboa_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 border border-green-500 px-6 py-3 hover:bg-green-500 hover:text-black transition-colors font-bold group"
            >
              <Download className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
              DOWNLOAD RESUME.PDF
            </a>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white mb-4">--- CONTACT INFO ---</h2>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-400" />
                <a href="mailto:enrique@metaverseprofessional.tech" className="hover:underline hover:text-white transition-colors">enrique@metaverseprofessional.tech</a>
              </li>
              <li className="flex items-center gap-3">
                <Github className="w-5 h-5 text-blue-400" />
                <a href="https://github.com/jegamboafuentes" target="_blank" rel="noreferrer" className="hover:underline hover:text-white transition-colors">github.com/jegamboafuentes</a>
              </li>
              <li className="flex items-center gap-3">
                <Linkedin className="w-5 h-5 text-blue-400" />
                <a href="https://www.linkedin.com/in/jegamboafuentes/" target="_blank" rel="noreferrer" className="hover:underline hover:text-white transition-colors">linkedin.com/in/jegamboafuentes</a>
              </li>
              <li className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-blue-400" />
                <a href="https://jegamboafuentes.medium.com/" target="_blank" rel="noreferrer" className="hover:underline hover:text-white transition-colors">jegamboafuentes.medium.com</a>
              </li>
              <li className="flex items-center gap-3">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-5 h-5 text-blue-400 shrink-0">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <a href="https://x.com/JEGamboaFuentes" target="_blank" rel="noreferrer" className="hover:underline hover:text-white transition-colors">x.com/JEGamboaFuentes</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="shrink-0">
          <img 
            src="/IMG_3569.jpg" 
            alt="Jorge Enrique Gamboa Fuentes" 
            className="w-48 h-48 object-cover rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md border-2 border-green-500 p-1 shadow-[0_0_15px_rgba(34,197,94,0.3)] grayscale hover:grayscale-0 transition-all duration-500"
          />
        </div>
      </div>
    </div>
  );
}
