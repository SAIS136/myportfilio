    $(function () {
      $("#year").text(new Date().getFullYear());

      const phrases = [
        "Building luminous web experiences.",
        "PHP, Laravel & realtime Socket.io.",
        "Frontend craft. Backend firepower.",
      ];
      let p = 0, i = 0, deleting = false;
      const $tw = $("#typewriter");

      function typeLoop() {
        const full = phrases[p];
        $tw.text(full.slice(0, i));
        if (!deleting && i < full.length) {
          i++;
          setTimeout(typeLoop, 70);
        } else if (!deleting && i === full.length) {
          deleting = true;
          setTimeout(typeLoop, 1400);
        } else if (deleting && i > 0) {
          i--;
          setTimeout(typeLoop, 35);
        } else {
          deleting = false;
          p = (p + 1) % phrases.length;
          setTimeout(typeLoop, 400);
        }
      }
      typeLoop();

      $("#nav-toggle").on("click", function () {
        const open = $("#mobile-menu").toggleClass("hidden").hasClass("hidden") === false;
        $(this).attr("aria-expanded", open);
        $(this).find("i").toggleClass("fa-bars fa-xmark");
      });

      $("#mobile-menu a, #nav-links a").on("click", function () {
        $("#nav-links a").removeClass("active");
        const href = $(this).attr("href");
        $('#nav-links a[href="' + href + '"]').addClass("active");
        $("#mobile-menu").addClass("hidden");
        $("#nav-toggle").attr("aria-expanded", "false").find("i").removeClass("fa-xmark").addClass("fa-bars");
      });

      const sections = ["home", "skills", "projects", "education", "contact"];
      function syncNav() {
        const y = $(window).scrollTop() + 120;
        let current = "home";
        sections.forEach((id) => {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= y) current = id;
        });
        $("#nav-links a").removeClass("active");
        $('#nav-links a[href="#' + current + '"]').addClass("active");
      }
      $(window).on("scroll", syncNav);
      syncNav();

      $("#contact-form").on("submit", function (e) {
        e.preventDefault();
        const name = $("#name").val().trim();
        const email = $("#email").val().trim();
        const message = $("#message").val().trim();
        if (!name || !email || !message) {
          $("#form-status").removeClass("hidden text-cyan-300").addClass("text-pink-400").text("Please fill in all fields.");
          return;
        }
        $("#form-status").removeClass("hidden text-pink-400").addClass("text-cyan-300").text("Thanks, " + name + "! Message queued locally (demo).");
        this.reset();
      });

      const replies = [
        "Got it — simulating a Firebase snapshot…",
        "Socket.io would emit this to the room in ms.",
        "Nice. Presence ping: you’re online.",
        "Logged as JSON payload on the wire.",
      ];
      let r = 0;

      function appendMsg(text, mine) {
        const cls = mine
          ? "ml-8 rounded-lg bg-cyan-400/20 px-3 py-2 text-cyan-100 msg-in"
          : "mr-8 rounded-lg bg-slate-800 px-3 py-2 text-slate-300 msg-in";
        $("#chat-log").append($("<p/>").addClass(cls).text(text));
        const log = $("#chat-log")[0];
        log.scrollTop = log.scrollHeight;
      }

      $("#chat-toggle").on("click", function () {
        const opening = $("#chat-panel").hasClass("hidden");
        $("#chat-panel").toggleClass("hidden");
        $(this).attr("aria-expanded", opening);
      });
      $("#chat-close").on("click", function () {
        $("#chat-panel").addClass("hidden");
        $("#chat-toggle").attr("aria-expanded", "false");
      });
      $("#chat-form").on("submit", function (e) {
        e.preventDefault();
        const text = $("#chat-input").val().trim();
        if (!text) return;
        appendMsg(text, true);
        $("#chat-input").val("");
        setTimeout(function () {
          appendMsg(replies[r % replies.length], false);
          r++;
        }, 600);
      });
    });