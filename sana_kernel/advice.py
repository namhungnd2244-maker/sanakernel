"""Catches advice in a timeline's text, in English and Vietnamese.

A timeline reports what a source found or recommended; it never tells the reader what to do.
So a directive ("should", "is recommended", "nên", "khuyến cáo") is refused unless the same
sentence first says who gave it ("the panel recommended...", "tác giả kết luận..."). Titles may
not carry one at all, and advice to the reader ("you should", "always order...") never passes.

This is a word check, not an understanding of the text. It can miss advice in other words, so a
reviewer still reads every record.
"""
from __future__ import annotations

import re
from typing import Optional
import unicodedata

_I = re.IGNORECASE

# The tests and treatments that advice is about.
_EN_ACT = (r"(?:MRI|CT|MR|PET|MIBG|ultrasound|ultrasonography|sonography|radiographs?|x-rays?|scans?|scanning|imaging"
           r"|biopsy|surgery|resection|screening|surveillance|follow-up|referral)\b")
_EN_DIRECTIVE = re.compile(
    r"\b(?:should|must|ought\s+to|needs?\s+to|ha(?:s|ve)\s+to)\b"
    r"|\b(?:is|are|be)\s+(?:not\s+)?(?:\w+ly\s+|now\s+|also\s+|still\s+|always\s+)?"
    r"(?:recommended|advised|indicated|contraindicated|required|mandatory|preferred|necessary|essential|advisable)\b"
    r"|\b(?:recommends?|advises?)\b"
    # "always scan", but not "patients who never received radiotherapy".
    r"|\b(?:always|never)\b(?!\s+(?:\w+ed|had|has|have|was|were|been|got|gave|given|shown|seen|found|underwent)\b)"
    r"|\brequires?\s+(?:an?\s+)?(?:\w+\s+){0,2}" + _EN_ACT + r"|\bneeds?\s+(?:an?\s+)?(?:\w+\s+){0,2}" + _EN_ACT + r"|\b(?:method|test|modality|investigation|treatment)\s+of\s+choice\b"
    r"|\bbest\s+to\s+\w+|\bpreferred\s+(?:first\s+)?(?:test|method|modality|investigation|examination|imaging|treatment|choice)\b", _I)
_EN_ACTIVE = re.compile(r"(?:recommends?|advises?)$", _I)
_EN_WHO = re.compile(
    r"\b(?:authors?|panel|groups?|guidelines?|reviews?|committees?|stud(?:y|ies)|trials?|reports?|consensus|papers?"
    r"|workshop|protocols?|campaign|society|investigators|experts?|association|update|statement|radiologists)\b"
    r".*?\b(?:recommend|conclud|stat(?:e[sd]?|ing)\b|propos|suggest|not(?:e[sd]?|ing)\b|report(?:s|ed)\b|advis|describ"
    r"|f(?:i|ou)nds?\b|argue|h(?:o|e)ld|judged|prefer|warn|set\s+out|consider|call(?:s|ed)\b|sa(?:y|id))", _I | re.S)
_EN_READER = re.compile(
    r"\b(?:you|we)\b(?:\s+\w+)?\s+(?:should|must|ought|need|have\s+to|recommend|advise|suggest)\b", _I)
_EN_IMPERATIVE = re.compile(
    r"(?:^|:\s+)[\"'(]*(?:please\s+)?(?:always|never|do\s+not|don't|use(?!\s+of\b)|order(?!\s+of\b)|perform|obtain|avoid"
    r"|give|consider|choose|prefer|start|stop|ensure|make\s+sure|request|refer|scan|screen|treat)\s+\w"
    r"|(?:^|:\s+)(?:repeat|follow|image|measure)\s+(?:(?:the|an?|all|every|each|children|patients|infants)\s"
    r"|\w+\s+(?:every|after|until|at|in|before|within)\b)", _I)
_EN_TITLE = re.compile(r"\b(?:recommended|can\s+be|is\s+enough|are\s+enough)\b", _I)

# What a Vietnamese directive is about: the acts a radiologist or treating doctor carries out.
_VI_ACT = r"(?:chụp|làm|dùng|sử\s+dụng|siêu\s+âm|xét\s+nghiệm|điều\s+trị|theo\s+dõi|tránh|chỉ\s+định|chọn|thực\s+hiện|sinh\s+thiết|phẫu\s+thuật|mổ|tiêm|cho\s+trẻ|được)"
_VI_DIRECTIVE = re.compile(
    r"(?<!\w)(?:khuyến\s+cáo|khuyến\s+nghị|khuyên|bắt\s+buộc|luôn\s+luôn|luôn\s+phải|cần\s+phải|không\s+được\s+phép"
    r"|(?:bác\s+sĩ|bệnh\s+nhân|trẻ(?:\s+em)?|người\s+bệnh)\s+(?:phải|cần|nên)"
    r"|(?<!không\s)cần\s+" + _VI_ACT + r")(?!\w)"
    # "nên" is advice, except as the link word "so": after a comma, before "chưa/đã", or in "trở nên".
    r"|(?<!trở\s)(?<!,\s)(?<!\w)nên(?!\w)(?!\s+(?:chưa|đã|vẫn|mới)(?!\w))"
    r"|(?<!\w)nên\s+" + _VI_ACT + r"(?!\w)", _I)
_VI_ACTIVE = re.compile(r"(?:khuyến\s+cáo|khuyến\s+nghị|khuyên)$", _I)
_VI_PASSIVE_BEFORE = re.compile(r"(?<!\w)được\s+$", _I)
_VI_WHO = re.compile(
    r"(?<!\w)(?:nhóm|hướng\s+dẫn|tác\s+giả|tổng\s+quan|hội(?!\s+chứng)(?!\s+chẩn)|ủy\s+ban|đồng\s+thuận|chuyên\s+gia"
    r"|nghiên\s+cứu|báo\s+cáo|thử\s+nghiệm|hệ\s+thống|cập\s+nhật)(?!\w)"
    r".*?(?<!\w)(?:khuyến\s+cáo|khuyến\s+nghị|khuyên|đề\s+xuất|đề\s+nghị|kết\s+luận|cho\s+rằng|cho\s+biết|cho\s+thấy"
    r"|ghi\s+nhận|nhận\s+định|nêu|mô\s+tả|đánh\s+giá|ưu\s+tiên|quy\s+định|sửa\s+đổi)(?!\w)", _I | re.S)
_VI_IMPERATIVE = re.compile(r"(?:^|:\s+|(?<!\w))hãy\s+\w|(?:^|:\s+)(?:luôn|đừng|không\s+được|tránh|nên)\s+\w"
                            r"|(?:^|:\s+)phải\s+" + _VI_ACT + r"(?!\w)|(?<!\w)tốt\s+nhất\s+(?:là\s+)?(?:nên\s+)?" + _VI_ACT + r"(?!\w)"
                            r"|(?:^|:\s+)(?:chỉ\s+định|chụp|siêu\s+âm|làm)\s+[^,.;]{1,40}\s+cho\s+(?:mọi|tất\s+cả)(?!\w)"
                            r"|(?:^|:\s+)(?:hãy\s+)?(?:ưu\s+tiên|cân\s+nhắc)\s+" + _VI_ACT + r"(?!\w)", _I)
# Said by the timeline about itself, or something that already happened to the children studied.
_VI_EXEMPT = re.compile(r"(?<!\w)(?:trẻ|bệnh\s+nhân|ca)\s+(?:phải|cần)\s+(?:(?!khi\s|nếu\s|vì\s)[^,.;]){1,40}\schiếm\s+\d|không\s+đưa\s+ra\s+khuyến\s+cáo|một\s+bộ\s+khuyến\s+cáo\s+từ(?!\w)|(?:về\s+sau|sau\s+đó)\s+cần(?!\w)"
                        r"|(?<=sau\skhi\s)[^,.;]*được\s+khuyên\s+dùng", _I)

# "The study found CT useful and MRI should be used": the finding ends at "and", so what follows is
# the timeline speaking. "The study concluded that ... and ..." still reports.
_NEW_CLAUSE = re.compile(r"\b(?:and|but|so|while|whereas)\b|(?<!\w)(?:và|nhưng|còn)(?!\w)", _I)
_REPORTED = re.compile(r"\bthat\b|(?<!\w)(?:rằng|là)(?!\w)", _I)

_SENTENCE = re.compile(r"(?<=[.!?;])\s+|\n+")


def _unattributed(sentence: str, directive: re.Pattern, active: re.Pattern, who: re.Pattern,
                  passive_before: Optional[re.Pattern] = None) -> Optional[str]:
    for match in directive.finditer(sentence):
        is_active = active.search(match.group()) and not (
            passive_before and passive_before.search(sentence[:match.start()]))
        # "The panel recommends X" names its author with the directive itself; "X is recommended" does not.
        before = sentence[:match.end() if is_active else match.start()]
        named = who.search(before)
        if not named:
            return match.group()
        after = before[named.end():]
        if not is_active and _NEW_CLAUSE.search(after) and not _REPORTED.search(after):
            return match.group()
    return None


def advice_in(text: str, title: bool = False) -> Optional[str]:
    """The words that make this text read as advice, or None."""
    text = unicodedata.normalize("NFC", text)
    text = _VI_EXEMPT.sub(" ", text)
    if title:
        found = _EN_TITLE.search(text) or _EN_DIRECTIVE.search(text) or _VI_DIRECTIVE.search(text)
        if found:
            return found.group()
    for sentence in _SENTENCE.split(text):
        sentence = sentence.strip()
        for pattern in (_EN_READER, _EN_IMPERATIVE, _VI_IMPERATIVE):
            found = pattern.search(sentence)
            if found:
                return found.group().strip(" :")
        found_words = (_unattributed(sentence, _EN_DIRECTIVE, _EN_ACTIVE, _EN_WHO)
                       or _unattributed(sentence, _VI_DIRECTIVE, _VI_ACTIVE, _VI_WHO, _VI_PASSIVE_BEFORE))
        if found_words:
            return found_words
    return None
