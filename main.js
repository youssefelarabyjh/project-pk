   function toggleMenu() {
   document.getElementById("navLinks").classList.toggle("active");
      }

      const video = document.getElementById("bgVideo");

    // تشغيل الفيديو تلقائيًا مع محاولة تفعيل الصوت
      window.addEventListener("load", () => {
      video.muted = false;
      const playPromise = video.play();

      if (playPromise !== undefined) {
         playPromise.catch(() => {
          // لو المتصفح منع الصوت
            video.muted = true;
            video.play();
         });
      }
      });

    // تبديل الصوت عند الضغط على الفيديو
      video.addEventListener("click", () => {
      video.muted = !video.muted;
      if (video.muted) {
         console.log("🔇 الصوت تم إيقافه");
      } else {
         console.log("🔊 الصوت تم تشغيله");
      }
   });


