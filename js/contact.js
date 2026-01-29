$(document).ready(function () {

  $("#contactForm").on("submit", function (e) {
    e.preventDefault();

    $(".text-danger").text(""); // تنظيف الأخطاء

    let name = $("input[name='name']").val().trim();
    let email = $("input[name='email']").val().trim();
    let message = $("textarea[name='message']").val().trim();

    let isValid = true;

    if (name === "") {
      $(".error-name").text("الاسم مطلوب");
      isValid = false;
    }

    if (email === "") {
      $(".error-email").text("البريد الإلكتروني مطلوب");
      isValid = false;
    }

    if (message === "") {
      $(".error-message").text("الرسالة لا يمكن أن تكون فارغة");
      isValid = false;
    }

    if (!isValid) return;

    // محاكاة إرسال (بدون باك إند)
    $("#successMsg").removeClass("d-none");
    $("#contactForm")[0].reset();

  });
  
  $("#contactForm").on("submit", function () {
  $("#spinner").removeClass("d-none");
  $(".btn-text").text("جارٍ الإرسال...");
});


});
