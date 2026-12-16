
import SwiftUI
import WebKit

struct ContentView: View {
    var body: some View {
        WebView()
            .frame(minWidth: 800, minHeight: 600)
    }
}

struct WebView: NSViewRepresentable {
    func makeNSView(context: Context) -> WKWebView {
        let webView = WKWebView()

        if let indexURL = Bundle.main.url(
            forResource: "index",
            withExtension: "html"
        ) {
            webView.loadFileURL(
                indexURL,
                allowingReadAccessTo: indexURL.deletingLastPathComponent()
            )
        } else {
            let errorHTML = """
            <html>
                <body style="background:#0f172a; color:white;
                             font-family:Arial; text-align:center;
                             padding:60px;">
                    <h1>Spy Game</h1>
                    <p>Could not find index.html in the app bundle.</p>
                </body>
            </html>
            """

            webView.loadHTMLString(errorHTML, baseURL: nil)
        }

        return webView
    }

    func updateNSView(_ webView: WKWebView, context: Context) {
    }
}

#Preview {
    ContentView()
}
