import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { format } from 'date-fns';

export const generateLFAPdf = (lfaData) => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;

    // Title Section
    doc.setFontSize(24);
    doc.setTextColor(41, 128, 185); // Blue
    doc.text('LFA Project Design Document', pageWidth / 2, 20, { align: 'center' });

    doc.setFontSize(16);
    doc.setTextColor(44, 62, 80);
    // Handle long intervention names
    const splitTitle = doc.splitTextToSize(lfaData.interventionName || 'Untitled Project', pageWidth - 40);
    doc.text(splitTitle, pageWidth / 2, 35, { align: 'center' });

    doc.setFontSize(10);
    doc.setTextColor(127, 140, 141);
    doc.text(`Generated on: ${format(new Date(), 'MMMM do, yyyy')}`, pageWidth / 2, 30 + (splitTitle.length * 8), { align: 'center' });

    let currentY = 50 + (splitTitle.length * 5);

    // Problem Statement
    doc.setFillColor(241, 245, 249);
    doc.rect(14, currentY, pageWidth - 28, 25, 'F');

    doc.setFontSize(11);
    doc.setTextColor(100, 100, 100);
    doc.text('Problem Statement:', 20, currentY + 8);

    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    const splitProblem = doc.splitTextToSize(lfaData.problem || 'No problem defined', pageWidth - 40);
    doc.text(splitProblem, 20, currentY + 16);

    currentY += 35 + (splitProblem.length * 5);

    // Executive Summary
    if (lfaData.summary) {
        doc.setFontSize(14);
        doc.setTextColor(41, 128, 185);
        doc.text('Executive Summary', 14, currentY);
        currentY += 8;

        doc.setFontSize(11);
        doc.setTextColor(50, 50, 50);
        const splitSummary = doc.splitTextToSize(lfaData.summary, pageWidth - 28);
        doc.text(splitSummary, 14, currentY);
        currentY += (splitSummary.length * 6) + 10;
    }

    // Main LogFrame Table
    doc.setFontSize(14);
    doc.setTextColor(41, 128, 185);
    doc.text('Logical Framework Matrix', 14, currentY);
    currentY += 5;

    const tableBody = [
        [
            { content: 'IMPACT', styles: { fontStyle: 'bold', fillColor: [220, 252, 231], textColor: [21, 128, 61] } },
            lfaData.logic.impact,
            '', // Indicators usually at outcome level for simple LFA, but we can leave blank or add specific impact indicators if we had them
            ''
        ],
        [
            { content: 'OUTCOME', styles: { fontStyle: 'bold', fillColor: [219, 234, 254], textColor: [29, 78, 216] } },
            lfaData.logic.outcome,
            lfaData.indicators.outcomeIndicators.map(i => `• ${i}`).join('\n'),
            lfaData.verification.map(v => `• ${v}`).join('\n')
        ],
        [
            { content: 'OUTPUTS', styles: { fontStyle: 'bold', fillColor: [243, 232, 255], textColor: [126, 34, 206] } },
            lfaData.logic.outputs.map(o => `• ${o}`).join('\n'),
            lfaData.indicators.outputIndicators.map(i => `• ${i}`).join('\n'),
            // Assumptions usually link levels. We'll list relevant assumptions here.
            lfaData.assumptions.filter(a => a.level.includes('Output')).map(a => `(Assumption) ${a.text}`).join('\n')
        ],
        [
            { content: 'ACTIVITIES', styles: { fontStyle: 'bold', fillColor: [255, 237, 213], textColor: [194, 65, 12] } },
            lfaData.logic.activities.map(a => `• ${a}`).join('\n'),
            'Inputs / Resources (To be defined)',
            lfaData.assumptions.filter(a => a.level.includes('Activity') || a.level.includes('Input')).map(a => `(Assumption) ${a.text}`).join('\n')
        ]
    ];

    autoTable(doc, {
        startY: currentY,
        head: [['Level', 'Narrative Summary', 'Indicators', 'Means of Verification / Assumptions']],
        body: tableBody,
        theme: 'grid',
        headStyles: { fillColor: [44, 62, 80], textColor: 255, fontSize: 11, fontStyle: 'bold' },
        styles: { fontSize: 10, cellPadding: 4, overflow: 'linebreak' },
        columnStyles: {
            0: { cellWidth: 25 },
            1: { cellWidth: 55 },
            2: { cellWidth: 55 },
            3: { cellWidth: 'auto' }
        },
        didDrawPage: (data) => {
            currentY = data.cursor.y + 10;
        }
    });

    // Strategy & Warning Section (New Page if needed, but likely fits or auto-paged)
    let finalY = doc.lastAutoTable.finalY + 15;

    // --- NEW SECTIONS: Feasibility, Inputs, Risks ---

    // 1. Feasibility & Inputs
    if (finalY > 250) { doc.addPage(); finalY = 20; }

    doc.setFontSize(14);
    doc.setTextColor(41, 128, 185);
    doc.text('Feasibility & Resources', 14, finalY);
    finalY += 8;

    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.setFont(undefined, 'bold');
    doc.text(`Estimated Timeline: ${lfaData.timeline || 'N/A'}`, 14, finalY);
    finalY += 6;
    doc.text(`Indicative Budget: ${lfaData.budget || 'N/A'}`, 14, finalY);
    doc.setFont(undefined, 'normal');
    finalY += 10;

    // Inputs List
    doc.setFontSize(11);
    doc.setTextColor(50, 50, 50);
    doc.text('Key Inputs:', 14, finalY);
    finalY += 6;
    doc.setFontSize(10);
    (lfaData.logic.inputs || []).forEach(input => {
        doc.text(`• ${input}`, 20, finalY);
        finalY += 5;
    });
    finalY += 10;

    // 2. Risk Management
    if (finalY > 230) { doc.addPage(); finalY = 20; }

    if (lfaData.risks && lfaData.risks.length > 0) {
        doc.setFontSize(14);
        doc.setTextColor(192, 57, 43); // Red color for risks
        doc.text('Risk Analysis & Mitigation', 14, finalY);
        finalY += 8;

        const riskBody = lfaData.risks.map(r => [r.risk, r.mitigation]);

        autoTable(doc, {
            startY: finalY,
            head: [['Risk', 'Mitigation Strategy']],
            body: riskBody,
            theme: 'striped',
            headStyles: { fillColor: [192, 57, 43], textColor: 255, fontSize: 10, fontStyle: 'bold' },
            styles: { fontSize: 10, cellPadding: 3 },
            columnStyles: { 0: { cellWidth: 80 }, 1: { cellWidth: 'auto' } },
            didDrawPage: (data) => { finalY = data.cursor.y + 10; }
        });

        finalY = doc.lastAutoTable.finalY + 15;
    }


    // Check if we need a new page
    if (finalY > 250) {
        doc.addPage();
        finalY = 20;
    }



    // Logic Score
    doc.setDrawColor(200, 200, 200);
    doc.line(14, finalY, pageWidth - 14, finalY);
    finalY += 10;

    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text(`Logic Clarity Score: ${lfaData.clarityScore}/100`, 14, finalY);

    // Save
    const safeName = (lfaData.interventionName || 'LFA_Design').replace(/[^a-z0-9]/gi, '_').substring(0, 30);
    doc.save(`${safeName}_Framework.pdf`);
};
