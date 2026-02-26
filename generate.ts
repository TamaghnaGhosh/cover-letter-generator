import fs from "fs";
import { Document, Packer, Paragraph, TextRun } from "docx";

const doc: Document = new Document({
  sections: [
    {
      children: [

        new Paragraph({
          children: [new TextRun(new Date().toDateString())]
        }),

        new Paragraph(""),

        new Paragraph("Hiring Manager"),
        new Paragraph("Company Name"),
        new Paragraph("Company Address"),
        new Paragraph(""),

        new Paragraph({
          children: [
            new TextRun({
              text: "Subject: Application for Frontend Developer Role",
              bold: true
            })
          ]
        }),

        new Paragraph(""),
        new Paragraph("Dear Hiring Manager,"),
        new Paragraph(""),

        new Paragraph(
          "I am writing to express my interest in the Frontend Developer position at your organization. " +
          "With over 4 years of professional experience, I specialize in building scalable, high-performance " +
          "web applications using Next.js, React.js, JavaScript, and TypeScript. I also have hands-on experience " +
          "working with micro-frontend architecture and modern modular frontend systems."
        ),

        new Paragraph(""),

        new Paragraph(
          "Throughout my career, I have developed responsive, user-friendly interfaces while optimizing performance " +
          "and maintainability. I have designed reusable component systems and scalable frontend structures that " +
          "support large applications and distributed teams. My experience includes collaborating closely with backend " +
          "teams to integrate APIs and ensure seamless end-to-end functionality."
        ),

        new Paragraph(""),

        new Paragraph(
          "In addition to development, I have strong experience structuring repositories, defining scalable project " +
          "architecture, and implementing best practices for clean code, modular design, and performance optimization. " +
          "I am comfortable working in complex codebases and contributing to architectural decisions that improve " +
          "application scalability and long-term maintainability."
        ),

        new Paragraph(""),

        new Paragraph(
          "I am passionate about building intuitive user experiences and continuously improving application performance. " +
          "I am confident that my technical expertise, architectural mindset, and commitment to quality would make me " +
          "a valuable addition to your team."
        ),

        new Paragraph(""),

        new Paragraph("Thank you for your time and consideration."),
        new Paragraph(""),

        new Paragraph("Sincerely,"),
        new Paragraph("Tamaghna Ghosh"),
        new Paragraph("Kolkata, India"),
        new Paragraph("Phone: Your Number"),
        new Paragraph("Email: Your Email")
      ]
    }
  ]
});

// Generate file
Packer.toBuffer(doc).then((buffer: Buffer) => {
  fs.writeFileSync("Frontend_Developer_Cover_Letter.docx", buffer);
  console.log("Cover Letter Created Successfully!");
});