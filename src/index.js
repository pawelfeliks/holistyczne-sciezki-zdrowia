// Jeden adres strony w Google: www przekierowuje na wersję bez www.
export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.holistycznesciezkizdrowia.pl") {
      url.hostname = "holistycznesciezkizdrowia.pl";
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
