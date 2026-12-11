
//
//  Spy_Game_MacApp.swift
//  Spy Game Mac
//
//  Created by Haytham Qaisar on 08/12/2026.
//

import SwiftUI
import AppKit

@main
struct Spy_Game_MacApp: App {

    init() {
        if let appIcon = NSImage(named: NSImage.Name("AppIcon")) {
            NSApplication.shared.applicationIconImage = appIcon
        }
    }

    var body: some Scene {
        WindowGroup {
            ContentView()
        }
    }
}
