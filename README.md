# Smart Copy

A Chrome extension that copies selected web content as HTML and replaces each image with its URL, for people who move web content into Google Docs or another rich text editor.

## Features

- Copies the selection as HTML, including headings, lists, tables, links and inline styles, with a plain text version alongside it.
- Replaces each image with its address, in the same place in the text, as plain text or as a clickable link.
- Turns relative link addresses into full URLs.
- Works from a keyboard shortcut, the right-click menu or the toolbar popup.
- Saves the image setting with Chrome sync storage.

The extension's interface is in Vietnamese.

## Requirements

- Google Chrome

## Installation

1. Download or clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the repository folder.
4. Reload any tab that was already open.

There is no build step.

## Usage

Select content on a page, then use one of these:

- Press `Alt+Shift+C`. A short message on the page confirms the copy.
- Right-click the selection and choose **Smart Copy (format + ảnh → link)**.
- Click the extension icon, then **Copy nội dung đã chọn** (Copy selected content).

Paste into your editor with the normal paste command, not "paste without formatting". You can change the shortcut at `chrome://extensions/shortcuts`.

### Image format

Use the **Link text thuần** (Plain text link) switch in the popup or on the options page:

| Switch | Result for each image |
| --- | --- |
| On (default) | `https://example.com/image.jpg` as text |
| Off | A link to the image, with the URL as its text |

### Good to know

- Styles that come from the page's stylesheets are not copied, only inline styles.
- Image URLs are in the HTML version only. The plain text version leaves them out.
- When Chrome does not allow the page to write HTML to the clipboard, for example on a site without HTTPS, only plain text is copied.
- The extension does not run on Chrome's own pages, such as `chrome://extensions`.

## Changelog

The current version is 1.2.0. See [CHANGELOG.md](CHANGELOG.md).

## Author

Hoang Nam (https://github.com/vannamhh)

## License

Free to use and modify. No attribution required.
