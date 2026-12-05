// Single removable Web Clip only. No MDM, VPN, certificates, or device permissions.
const profile = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>PayloadContent</key><array><dict>
<key>PayloadType</key><string>com.apple.webClip.managed</string>
<key>PayloadVersion</key><integer>1</integer>
<key>PayloadIdentifier</key><string>com.anchittandon.timeshealth.webclip</string>
<key>PayloadUUID</key><string>19C3290C-20F4-47D8-8A36-EDE499A1DCEE</string>
<key>PayloadDisplayName</key><string>Times Health+ Preview</string>
<key>URL</key><string>https://times-health.anchit-tandon.com/</string>
<key>Label</key><string>Times Health+</string>
<key>Icon</key><data>iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAIAAACyr5FlAAAB60lEQVR42u3dsY3CQBCGUWxRCPQCCdRLRDG0Qo4QYLTa3dH/XswFN/o85wDNLYfLaQfvrEaAOBAH4kAciANxIA7EgTgQB4gDcSAOxIE4EAfiQByIA3GAOBAH4kAciANxIA7EgTgQB4gDcSAOxEEP+/Df/3G7f/7A8XqOHc4SezDuaxYSSYxjUxbJiazK6POz4kAckWsjcHnYHIij3UOfszxsDsSBOBAH4kAciANxIA7EgThAHIgDcSAOxIE4EAfiQByIA8SBOBAH4kAciANxIA7EgThAHIgDcdDS+DukafcbNxl7+XRkHLKYPJExcciiRCKrMqroPzcvpEwTh7VRaHo2B3PEYW3UmqHNgTgQB+JAHIgDcSAOxIE4EEcXyf8XvuIMbQ6micPyKDQ9m4OZ4rA8qszNt89lMWUcEpl8y46Po2KFIX8ZvZAiDsSBOBAH4kAciANxIA7EAeJAHIgDcSAOxIE4EAfiQBwgDsSBOBAH4kAciANxIA7EAeJAHIgDcfyl1a2mnGuINgfiaPTQRx1RtTkQR4tHP+32ctAd0hebzpJmnuTOjePHRJIvtafHgXcOxIE4EAfiQByIA3EgDsQB4kAciANxIA7EgTgQB+JAHCAOxIE4EAfiQByIA3EgDsQB4kAciANx0MkTpktOh6SPfokAAAAASUVORK5CYII=</data>
<key>FullScreen</key><true/>
<key>IsRemovable</key><true/>
<key>Precomposed</key><true/>
</dict></array>
<key>PayloadType</key><string>Configuration</string>
<key>PayloadVersion</key><integer>1</integer>
<key>PayloadIdentifier</key><string>com.anchittandon.timeshealth.profile</string>
<key>PayloadUUID</key><string>3A4527C9-C6F8-4F48-9194-AE0C87B29604</string>
<key>PayloadDisplayName</key><string>Times Health+ Web App</string>
<key>PayloadDescription</key><string>Adds one removable home screen web shortcut to the independent Times Health+ preview. No device management or other settings.</string>
<key>PayloadOrganization</key><string>Anchit Tandon - independent preview</string>
<key>PayloadRemovalDisallowed</key><false/>
</dict></plist>`;
export function GET() {
 return new Response(profile,{headers:{"Content-Type":"application/x-apple-aspen-config","Content-Disposition":'attachment; filename="times-health.mobileconfig"',"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
}
