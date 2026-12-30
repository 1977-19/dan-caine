import SwiftUI
import WebKit

struct WebView: UIViewRepresentable {
    final class Coordinator: NSObject, WKNavigationDelegate, WKScriptMessageHandler {
        // Web links (including target="_blank") open in Safari.
        func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            if let url = action.request.url, ["http", "https"].contains(url.scheme ?? "") {
                UIApplication.shared.open(url)
                decisionHandler(.cancel)
            } else {
                decisionHandler(.allow)
            }
        }

        // Maxim card export: show the share sheet so the image can be saved.
        func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
            guard let dataURL = message.body as? String,
                  let base64 = dataURL.split(separator: ",").last,
                  let data = Data(base64Encoded: String(base64)),
                  let image = UIImage(data: data),
                  let view = message.webView,
                  let root = view.window?.rootViewController else { return }
            let sheet = UIActivityViewController(activityItems: [image], applicationActivities: nil)
            sheet.popoverPresentationController?.sourceView = view
            sheet.popoverPresentationController?.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.midY, width: 1, height: 1)
            root.present(sheet, animated: true)
        }
    }

    func makeCoordinator() -> Coordinator { Coordinator() }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.userContentController.add(context.coordinator, name: "savePng")
        let w = WKWebView(frame: .zero, configuration: config)
        w.navigationDelegate = context.coordinator
        if let url = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "web") {
            w.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
        }
        return w
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}
}

@main struct DanCaineApp: App {
    var body: some Scene { WindowGroup { WebView().ignoresSafeArea() } }
}
