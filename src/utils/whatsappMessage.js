export const sendWhatsApp = (data) => {
    const message = `
Hello, I want enquiry regarding welding work.

Name: ${data.name}
Mobile: ${data.mobile}
Service: ${data.service}
Message: ${data.message}
`;

    // Example number, we can replace this later or leave as placeholder
    const phoneNumber = "919999999999";
    window.open(
        `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message.trim())}`,
        "_blank"
    );
};
