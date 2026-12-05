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
<key>Icon</key><data>iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAIAAACyr5FlAAACMUlEQVR42u3dwVHDMBCGUaKhCGgEDlA+FyqhDRpIAhjbWu3/3hkOlj+v8AxRLk9vLw9wzbAEiANxIA7EgTgQB+JAHIgDcYA4EAfiQByIA3EgDsSBOBAHiANxIA7EgTgQB+JAHIgDcYA4uOkx/Pq/Pj7v/8Dz+2vs4lwyT/b5sQmVhG4rG8rY/FsmR/MsYkfIUIYRkh7Hvnc0pA+vsmTHccSDnjA8hjL0YVtBHIijyOTvvbOYHIgDcSAOxIE4EAfiQByIA3GAOBAH4kAciANxIA7EgTgQB4gDcSAOxIE4EAfiQBy0U+I0wcBTHH9j+rGFM+PQRPFKhjLqm7VWEyaHLFYZIUMZRkiJOJSx1hp6laVAHMbGcis5lKEP2wriYK047CmLrqrJgTgQB+JAHIgDcSAOxIE4EMeRcr78/UwnrKrJgTgoG4edZcX1HM2uRxm2FdrFYXistYaj8bUp45+mfZDa/w7Wf6hG1NUqY43JYYrUf35KxLF0do1HoFdZxIE4EAfiQByIA3EgDsSBOEAciANxIA7EgTgQB+JAHIgDxIE4EAfiQByIA3EgDsSxlqM/At/7lBGTA3EgjjMnf/uTqyImxxF3MeFMM9sK8XHs+6CHHIUYNDn2uqM5h2Q2P03wqs1HDKadnZr4N8e2exx4qm7i5PjTFEk+aTk9DmwriANxIA7EgTgQB+JAHIgDxIE4EAfiQByIA3EgDsSBOEAciANxIA7EgTgQB+JAHIgDxME932YNcMsOrQjWAAAAAElFTkSuQmCC</data>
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
