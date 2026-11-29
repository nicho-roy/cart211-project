/**
 * Adds a dialog element to the document body
 * Example usage:
 * new Popup({
        title: "Test",
        message: "testmessagfe",
        buttons: [
            {label: "okay"},
            {label: "next", onClick: () => location.href = PATH.survey[2]}
        ]
    });
 */
class Popup {
    static zCounter = 1000;
    constructor({ title = "Notice", message = "", buttons = [], onClose = null, x = null, y = null }) {
        this.popup = document.createElement("dialog");
        this.popup.className = "popup";
        
        //Header
        this.header = document.createElement("div");
        this.header.className = "popup-header";

        const titleElement = document.createElement("div");
        titleElement.textContent = title;

        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.textContent = "✖";
        //for dismiss to be used by closed buttons with {dismiss: true}, and for any onClose behaviour defined
        const dismiss = () => {
            if (onClose && onClose() === false) return; // onClose can still cancel by returning false
            this.close();
        };
        closeBtn.addEventListener("click", dismiss);

        this.header.append(titleElement,closeBtn);

        //Body
        this.body = document.createElement("div");
        this.body.className = "popup-body";
        //allow for html input
        if (message instanceof Node) {
            //an element variable: img, div, etc...
            this.body.appendChild(message);
        } else if (message && message.html !== undefined) {
            //an obj with html: { html: "....."}
            this.body.innerHTML = message.html;
        } else {
            //plain str
            this.body.textContent = message;
        }

        //Footer, buttons
        this.footer = document.createElement("div");
        this.footer.className = "popup-footer"
        for (const { label, onClick, dismiss: isDismiss } of buttons) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.textContent = label;
            btn.addEventListener("click", () => {
                if (isDismiss) return dismiss();
                if (onClick) onClick();
                this.close();
            });
            this.footer.appendChild(btn);
        }

        //append all to popup
        this.popup.append(this.header,this.body,this.footer);
        this.makeDraggable();

        //add css for custom x: and y:
        const toCss = v => typeof v === "number" ? v + "px" : v;

        if (x !== null) {
            // cancel the browser's default horizontal centering
            this.popup.style.margin = "0";
            this.popup.style.right = "auto";
            this.popup.style.left = toCss(x);
        }
        if (y !== null) {
            this.popup.style.top = toCss(y);
        }
    }

    /**
     * appends popup to page
     */
    show() {
        document.body.appendChild(this.popup);
        this.popup.style.zIndex = ++Popup.zCounter;
        this.popup.show();
        return this;
    }

    close() {
        this.popup.close();
        this.popup.remove(); //remove from DOM
    }

    /**
     * copied code
     */
    makeDraggable() {
        let offsetX = 0, offsetY = 0;

        const drag = e => {
            this.popup.style.left = e.clientX - offsetX + "px";
            this.popup.style.top = e.clientY - offsetY + "px";
        };

        this.header.addEventListener("pointerdown", e => {
            if (e.target.closest("button")) return;
            const rect = this.popup.getBoundingClientRect();
            offsetX = e.clientX - rect.left;
            offsetY = e.clientY - rect.top;
            Object.assign(this.popup.style, {
                position: "fixed", margin: "0",
                left: rect.left + "px", top: rect.top + "px"
            });
            this.header.setPointerCapture(e.pointerId);
            this.header.addEventListener("pointermove", drag);
        });

        this.header.addEventListener("pointerup", () => {
            this.header.removeEventListener("pointermove", drag);
        });
    }
}