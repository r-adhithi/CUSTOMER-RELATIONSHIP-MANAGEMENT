from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
import io
from datetime import datetime

def generate_invoice_pdf_bytes(invoice_data: dict) -> bytes:
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter, rightMargin=36, leftMargin=36, topMargin=36, bottomMargin=36)
    story = []
    styles = getSampleStyleSheet()

    # Title Style
    title_style = ParagraphStyle(
        'InvoiceTitle',
        parent=styles['Heading1'],
        fontSize=24,
        leading=28,
        textColor=colors.HexColor('#0284c7'),
        fontName='Helvetica-Bold'
    )
    
    body_style = ParagraphStyle(
        'InvoiceBody',
        parent=styles['Normal'],
        fontSize=10,
        leading=14,
        textColor=colors.HexColor('#334155')
    )

    # Header
    story.append(Paragraph("OFFICIAL INVOICE", title_style))
    story.append(Spacer(1, 12))

    # Invoice Details Table
    header_data = [
        [Paragraph(f"<b>Invoice Number:</b> {invoice_data.get('invoice_number', 'N/A')}", body_style),
         Paragraph(f"<b>Date:</b> {invoice_data.get('date', datetime.utcnow().strftime('%Y-%m-%d'))}", body_style)],
        [Paragraph(f"<b>Customer Name:</b> {invoice_data.get('customer_name', 'Client')}", body_style),
         Paragraph(f"<b>Due Date:</b> {invoice_data.get('due_date', 'N/A')}", body_style)],
    ]
    header_table = Table(header_data, colWidths=[260, 260])
    header_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#f8fafc')),
        ('PADDING', (0,0), (-1,-1), 8),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('LINEBELOW', (0,0), (-1,-1), 1, colors.HexColor('#e2e8f0')),
    ]))
    story.append(header_table)
    story.append(Spacer(1, 20))

    # Line Items Table
    items_data = [
        ["Description", "Qty", "Unit Price", "Total Amount"],
        [invoice_data.get('description', 'Enterprise CRM Suite License'), "1", f"${invoice_data.get('subtotal', 0):,.2f}", f"${invoice_data.get('subtotal', 0):,.2f}"],
    ]
    
    items_table = Table(items_data, colWidths=[260, 60, 100, 100])
    items_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#0284c7')),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
        ('FONTSIZE', (0,0), (-1,0), 10),
        ('ALIGN', (1,0), (-1,-1), 'CENTER'),
        ('PADDING', (0,0), (-1,-1), 8),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#cbd5e1')),
    ]))
    story.append(items_table)
    story.append(Spacer(1, 20))

    # Summary
    subtotal = invoice_data.get('subtotal', 0)
    tax = subtotal * 0.18
    total = subtotal + tax

    summary_data = [
        ["Subtotal:", f"${subtotal:,.2f}"],
        ["Tax (18% GST):", f"${tax:,.2f}"],
        ["Grand Total:", f"${total:,.2f}"],
    ]
    summary_table = Table(summary_data, colWidths=[420, 100])
    summary_table.setStyle(TableStyle([
        ('ALIGN', (0,0), (-1,-1), 'RIGHT'),
        ('FONTNAME', (0,2), (-1,2), 'Helvetica-Bold'),
        ('TEXTCOLOR', (0,2), (-1,2), colors.HexColor('#0284c7')),
        ('PADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(summary_table)

    doc.build(story)
    buffer.seek(0)
    return buffer.getvalue()
