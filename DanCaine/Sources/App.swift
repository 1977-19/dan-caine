import SwiftUI
import WebKit
struct WebView: UIViewRepresentable {
    func makeUIView(context: Context) -> WKWebView {
        let w = WKWebView()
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
