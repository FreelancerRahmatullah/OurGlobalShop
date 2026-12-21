// স্টিকি হেডারের নিচে নিখুঁতভাবে নির্দিষ্ট সেকশনে স্ক্রল করার হেল্পার ফাংশন
export function scrollToSection(sectionId) {
  setTimeout(() => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 115; // ওপরের স্টিকি নেভবারের উচ্চতা বাদ দেওয়া হচ্ছে
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - headerOffset,
        behavior: 'smooth'
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, 120);
}
