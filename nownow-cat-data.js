/* =========================================================================
   NOWNOW TAROT — KHO THOẠI MÈO ĐEN & 22 LÁ ẨN CHÍNH (BẢN NON-AI TỰ NHIÊN)
   Đặt file này cùng thư mục với index.html và nownow-cat.json.
   ========================================================================= */

const catTarotMiniCards = [
  "🎴 <b>0. The Fool (Khởi Đầu Mới):</b> Thôi đừng để chuyện cũ níu chân nữa bà ơi. Mạnh dạn bước thử một bước mới đi, biết đâu lại nhẹ người hẳn 🌱✨",
  "🎴 <b>I. The Magician (Người Kiến Tạo):</b> Bà đủ sức làm được hết á, chỉ là hay tự nghi ngờ mình quá thôi. Tin tay mình một lần rồi làm tới đi nha 🪄🔥",
  "🎴 <b>II. The High Priestess (Trực Giác):</b> Thật ra trong bụng bà biết đáp án từ lâu rồi, chỉ là chưa dám thừa nhận thôi. Tin linh cảm đầu tiên của mình đi 🌙🔮",
  "🎴 <b>III. The Empress (Yêu Lấy Mình):</b> Gom năng lượng về chăm lại bản thân đi bà. Mình tươi tắn, vui vẻ trước thì chuyện tốt tự khắc tìm tới 👑🌷",
  "🎴 <b>IV. The Emperor (Giữ Ranh Giới):</b> Hiền với người ta không có nghĩa là ai muốn nói gì, đối xử sao cũng chịu. Tới lúc bà đặt lại giới hạn cho mình rồi đó 🛡️⚡",
  "🎴 <b>V. The Hierophant (Sống Đúng Chất):</b> Khỏi phải gồng mình cho giống tiêu chuẩn của ai hết. Bà cứ sống đúng kiểu bà thấy thoải mái nhất là đẹp rồi 📖🕯️",
  "🎴 <b>VI. The Lovers (Chọn Người Chọn Mình):</b> Đừng chọn đại chỉ vì lúc đó đang cô đơn nha bà. Chọn ai mà ở cạnh họ đầu óc bà được yên ổn nhất á 💞⚖️",
  "🎴 <b>VII. The Chariot (Đi Tiếp Thôi):</b> Chốt hướng rồi thì đi thẳng một mạch luôn bà. Ngoái lại hoài chỉ tổ nặng lòng chứ chuyện cũ đâu có đổi được 🐎🌟",
  "🎴 <b>VIII. Strength (Dịu Dàng Với Mình):</b> Mạnh mẽ đâu phải lúc nào cũng gồng lên bất cần. Dám nhận mình đang mệt, đang buồn mới là giỏi đó bà 🦁💖",
  "🎴 <b>IX. The Hermit (Lùi Lại Một Nhịp):</b> Ngoài kia ồn quá thì tắt bớt đi bà. Ngồi yên lại một chút, nói chuyện tử tế với lòng mình là tự thấy đường ra à 🏮🌌",
  "🎴 <b>X. Wheel of Fortune (Đổi Gió):</b> Đoạn bế tắc sắp qua rồi đó bà. Hôm nay thử đổi một thói quen nhỏ xíu thôi là thấy không khí khác liền 🎡✨",
  "🎴 <b>XI. Justice (Công Bằng Cho Mình):</b> Lỗi của ai thì trả về cho người đó đi bà, đừng ôm hết vào người rồi tự dằn vặt một mình nữa nha ⚖️🕊️",
  "🎴 <b>XII. The Hanged Man (Đổi Góc Nhìn):</b> Có mấy chuyện bị chững lại tưởng xui, ai dè lại là lúc trời giữ bà khỏi đâm đầu vô chỗ dở. Thử nhìn ngược lại coi 🙃💡",
  "🎴 <b>XIII. Death (Khép Lại):</b> Cánh cửa nào cũ mục quá rồi thì đóng hẳn đi bà, đừng giữ hờ nữa. Khép cái cũ lại thì chuyện mới mới có chỗ bước vô 🦋🌅",
  "🎴 <b>XIV. Temperance (Từ Từ Thôi):</b> Vết thương nào cũng cần thời gian, đừng ép mình phải hết buồn trong một đêm nha bà. Cứ đỡ hơn hôm qua một chút là ổn rồi 🧪🌈",
  "🎴 <b>XV. The Devil (Gỡ Ràng Buộc):</b> Nếu một mối quan hệ làm bà cứ vừa đau vừa không dứt ra được, coi chừng bà đang tự trói mình vô thói quen cũ đó. Mở khóa bước ra đi bà ⛓️🔓",
  "🎴 <b>XVI. The Tower (Vỡ Ảo Tưởng):</b> Sự thật lộ ra lúc đầu hơi sốc thiệt, nhưng thà đau một lần rồi sáng mắt còn hơn sống mãi trong mù mờ bà ha ⚡🏰",
  "🎴 <b>XVII. The Star (Bình Yên Trở Lại):</b> Qua hết mấy ngày nặng nề này rồi bà sẽ thấy nhẹ hẫng lại thôi. Chuyện dịu dàng vẫn đang chờ bà phía trước á 🌟🕊️",
  "🎴 <b>XVIII. The Moon (Đừng Tin Nỗi Sợ Đêm Khuya):</b> Mấy nỗi lo lúc nửa đêm toàn bị đầu óc mệt mỏi phóng đại lên thôi. Sáng mai tỉnh táo nhìn lại thấy nó nhỏ xíu à 🌕🐺",
  "🎴 <b>XIX. The Sun (Sáng Rõ Rồi):</b> Mấy chuyện lấn cấn sắp thông suốt hết rồi bà ơi! Chuẩn bị đón mấy ngày nhẹ đầu và vui vẻ trở lại nha ☀️🌻",
  "🎴 <b>XX. Judgement (Tha Thứ Cho Mình):</b> Đừng trách bản thân hồi xưa sao khờ quá nữa bà. Lúc đó bà chỉ có chừng đó trải nghiệm, bà đã cố hết sức rồi 🎺💖",
  "🎴 <b>XXI. The World (Trọn Vẹn):</b> Chúc mừng bà đi qua được một chặng khó nhằn! Sau chuyện này bà vừa cứng cáp hơn vừa hiểu mình muốn gì hơn hẳn luôn 🌍👑"
];

let catPassiveDialogues = [
  "Meo~ Xem bài với Now 1 lần xong là làm bạn luôn, sau này có chuyện buồn cứ nhắn tâm sự 0đ nha bà 💝",
  "Mew~ Ở đây không cần đặt cọc trước đâu. Nói chuyện tới khi bà thấy nhẹ lòng mới dừng đồng hồ tính phí ✨",
  "Meo~ Now xem bài kết hợp tâm lý thực tế, nói thẳng dễ hiểu chứ không phán bừa hù dọa đâu nha 🧠",
  "Miaow~ Có mấy ca tưởng hết duyên mấy tháng rồi vẫn quay lại nhắn tin á, bấm Hộp Thư đọc thử đi bà 📱",
  "Meo~ Đêm khuya mất ngủ mà lòng rối quá thì chọn ca Cú Đêm (0h - 4h), Now thức nghe cùng bà nghen 🌙",
  "Mew~ Có chuyện gì riêng khó kể cứ gõ sơ vào ô ở Bước 2 nha, Now đọc kỹ hết á ✍️",
  "Miaow~ Nghĩ một mình hoài dễ bị quẩn lắm bà, kéo xuống chọn giờ rồi gỡ từng chút với Now đi 🌷",
  "Meo~ Hôm nay đội cái mũ xinh ngồi đây đợi nghe chuyện của bà nè 🎩🐾",
  "Mew~ Buồn quá thì đi ăn miếng gì ấm bụng trước đi bà, đói bụng dễ suy nghĩ tiêu cực lắm á 🍰🐾",
  "Miaow~ Cứ đi mãi một lối cũ thì khó gặp chuyện mới lắm, hôm nay thử đổi gió một chút coi sao bà ✨",
  "Meo~ Dám thừa nhận mình đang mệt đã là giỏi rồi, đừng tự trách mình yếu đuối nữa nha 🦁💖",
  "Mew~ Bấm vô tui đi bà, tui có nhiều chuyện muốn kể riêng cho bà nghe lắm nè 🐾💌"
];

// 1. TÂM LÝ ĐỜI THƯỜNG & GỠ RỐI (GẦN GŨI, KHÔNG VĂN SÁCH GIÁO KHOA)
const CAT_POOL_CBT_JUNG = [
  "Thôi đừng gồng kiểu 'tui ổn, sao cũng được' nữa bà ơi. Giấu người ngoài được chứ sao qua mắt được con mèo đen này 🐾",
  "Hay suy nghĩ nhiều không phải tại bà rảnh đâu, tại hồi trước từng bị đau nên giờ đầu óc cứ phải phòng xa trước cho chắc á 🕯️",
  "Bà hay sợ người ta phật ý nên toàn tự nuốt ấm ức vô trong đúng hơm? Thương người vừa thôi, chừa phần thương mình nữa nha 🌱💖",
  "Không phải bà vô cảm đâu. Tại trước giờ nhạy cảm quá, mệt quá nên lòng nó tự đóng lại một chút cho đỡ đau thôi 🧠",
  "Đôi khi chuyện gì đó chưa thành không phải do bà xui đâu, mà do lúc này nó chưa hợp với sức mình thôi à 🔮",
  "Thứ làm bà mệt nhất không phải chuyện đã qua, mà là tối nào nằm xuống bà cũng tự tua lại nó cả trăm lần trong đầu á 🌙",
  "Nỗi sợ nào bà càng né không dám gọi tên ra, nó càng âm thầm kéo bà đi vòng vòng hoài luôn á 🕯️🐾",
  "Bà hay mặc định người ta cũng tử tế giống mình xong rồi tự hụt hẫng đúng hơm? Nhìn cách họ làm với bà kìa, đừng nghe lời hứa suông 🪞",
  "Từ chối người khác mà cứ thấy áy náy là bà đang dễ tính với thiên hạ quá rồi đó. Tập nói không đi bà, nhẹ người lắm 🛡️✨",
  "Có mấy chuyện tưởng do số phận trêu ngươi, hóa ra toàn là vết thương cũ chưa lành nên mình cứ vô thức đụng trúng kiểu người giống nhau 🧩",
  "Buồn hay giận đâu có gì xấu đâu bà. Nó chỉ đang nhắc bà là có chỗ nào đó đang làm bà không thoải mái thôi 💌",
  "Đừng vì tiếc 1-2 năm đã lỡ dành cho ai đó mà cố chịu đựng thêm mấy năm nữa nha bà. Sai thì dừng sớm đỡ đau hơn ⏳✂️",
  "Nhiều lúc bà nhớ một người không phải vì còn yêu nhiều đâu, chỉ là quen có họ mỗi ngày rồi nên thiếu thói quen đó thôi 🌊",
  "Vừa muốn được thương mà vừa sợ bị tổn thương, thành ra cứ đẩy người ta ra xong lại mong họ đừng đi đúng hơm 🥺",
  "Mấy hôm đang mệt rã rời thì đừng ngồi tự chấm điểm cuộc đời mình nha bà. Nghỉ ngơi xong mai nhìn lại thấy khác liền 🔋🌷",
  "Biết mình đang buồn đã tốt, hiểu vì sao mình buồn càng tốt, nhưng nhớ đừng tự mắng mình vì chuyện đó nha bà ✨",
  "Cầu toàn quá nhiều khi không phải vì siêng đâu, mà tại sợ làm sai rồi bị người ta chê á 🎭🐾",
  "Nếu cùng một kiểu chuyện buồn mà cứ lặp lại với mấy người khác nhau, chắc tới lúc bà dừng lại xem mình đang vướng ở đâu rồi 🔄",
  "Đói bụng là đầu óc hay nghĩ quẩn lắm nha. Hôm nào tụt mood quá cứ ăn tô gì nóng nóng trước rồi tính tiếp 🍲🐾",
  "Cảm xúc càng cố đè xuống thì tới lúc nó trào lên càng mệt. Có buồn thì cứ khóc một trận hoặc kể ra cho nhẹ nha bà 🎈",
  "Có những ngày chỉ cần ngủ dậy, ăn uống đàng hoàng và không tự dằn vặt mình đã là giỏi lắm rồi á 🏆💖",
  "Linh cảm thật nó êm lắm, nói một câu là bà thấy rõ liền. Còn lo âu thì cứ ồn ào bắt bà phải cuống lên ngay lập tức 🧘‍♀️🔮",
  "Cùng một chuyện nhưng đổi góc nhìn một cái là thấy nhẹ đi nửa gánh liền. Lúc rối quá thì kiếm người ngồi gỡ chung cho lẹ 🔄✨",
  "Bà đâu có trách nhiệm phải làm vừa lòng tất cả mọi người. Lo cho tâm trạng của bà trước tiên đi đã 👑",
  "Mấy giai đoạn thấy mọi thứ im ắng hẳn lại, cứ coi như trời cho bà chút khoảng trống để thở và sắp xếp lại lòng mình nha 🌌"
];

// 2. TÌNH CẢM, CRUSH, MẬP MỜ & NGƯỜI YÊU CŨ
const CAT_POOL_LOVE_DECODE = [
  "Bắt quả tang định vào trang cá nhân người ta coi story nữa đúng hơm?! Cất điện thoại đi bà, coi xong lại mất ngủ bây giờ 🛑😿",
  "Không trả lời tin nhắn cũng là một câu trả lời rồi đó bà. Đừng tự nghĩ hộ người ta lý do 'chắc ảnh bận' nữa nha 📱💔",
  "Đừng đứng chờ người ta tới làm mình vui. Bà cứ chăm cho cuộc sống của mình xịn lên, tự khắc gặp đúng người tử tế 🌺🦋",
  "Lúc vui thì đi ăn đi chơi hợp nhau dễ lắm. Tới lúc cãi nhau coi họ đối xử với bà ra sao mới biết đi đường dài được không ⚖️🔥",
  "Khi nào bà hết sốt ruột chuyện phải có người yêu, lúc đó thần thái bà tự nhiên thoải mái hẳn, dễ gặp đúng tần số hơn nhiều ✨👑",
  "Người thật lòng thương bà sẽ không để bà phải thức khuya đi đoán xem trong lòng họ có mình hay không đâu 💡💖",
  "Chết nhất của kiểu mập mờ là họ cho bà có 1 phần hy vọng thôi, còn 9 phần còn lại là bà tự tưởng tượng thêm trong đầu 🎨🌫️",
  "Lúc họ rảnh hay buồn thì nhắn ngọt xớt, lúc bà cần thì lặn mất tăm... Kiểu đó không phải bận đâu, là giữ bà làm phương án dự phòng đó 🍞🚨",
  "Cãi nhau xong im lặng bỏ mặc bà tự suy diễn cả mấy ngày không phải là điềm tĩnh đâu, mà là không chịu đối mặt để giải quyết á 🧊🛑",
  "Ở cạnh ai mà lúc nào cũng phải rón rén lựa lời vì sợ họ giận, thì mệt gần chết chứ yêu đương gì nổi bà ơi 🥺🥀",
  "Người yêu cũ im bặt mấy tháng rồi tự dưng quay lại nhắn tin... Khoan vội mềm lòng, phải xem người ta có thật sự đổi tính chưa đã 📻🔍",
  "Tim đập thình thịch lúc ở cạnh ai đó chưa chắc đã là định mệnh đâu nha, coi chừng là người bà đang hồi hộp lo âu đó 💓⚠️",
  "Bà đang thương con người thật của họ bây giờ, hay thương cái phiên bản tốt đẹp mà bà tự mong họ sẽ đổi vì bà? Nghĩ kỹ coi 💭🪞",
  "Ngày nào cũng đi đúng một con đường, gặp đúng mấy người cũ thì khó gặp duyên mới lắm. Cuối tuần thử ra quán lạ ngồi coi sao bà 🛵✨",
  "Đừng cố hy sinh quá mức để đổi lấy sự công nhận từ ai hết. Thứ gì phải hạ mình xin mới có thì giữ cũng mệt lắm 💎🛡️",
  "Một người cứ đuổi theo hỏi cho rõ, một người cứ lùi lại im lặng — cặp đó càng cố kéo càng mệt cả đôi. Phải biết điểm dừng nha bà 🏃‍♀️🌀",
  "Ở cạnh người trưởng thành dễ chịu lắm: họ không ép bà phải giống họ, càng không bao giờ hạ thấp bà để tỏ ra mình giỏi hơn 🌿🤝",
  "Ai thật sự muốn ở bên bà thì bận cỡ nào họ cũng tự tìm cách tới, không để bà đứng đợi trong mưa đâu ☔🚗",
  "Đừng đem lòng đang tổn thương đi dựa vào một người chỉ muốn nói chuyện giết thời gian nha bà. Giữ mình kỹ vào 💎🐾",
  "Cắt liên lạc không phải để thử lòng xem họ có chạy theo không, mà để đầu óc bà có khoảng yên tĩnh cai dần thói quen nhớ họ á ✂️🧘‍♀️"
];

// 3. CÔNG VIỆC, ĐỊNH HƯỚNG & ĐỜI SỐNG
const CAT_POOL_CAREER_LIFE = [
  "Đâu có ai mới ra đời đã biết liền mình hợp nghề gì đâu bà. Cứ làm, cứ va vấp một hồi mới biết mình chịu nhiệt được với việc nào nhất 💪🔥",
  "Việc nào mà sáng nào ngủ dậy bà cũng thấy ngán ngẩm, vắt kiệt sức thì lương cao mấy cũng nên tính đường lui dần nha 🏥💼",
  "Tuổi đôi mươi thấy chênh vênh là chuyện bình thường lắm bà. Có lúc mù mờ vậy mới chịu dừng lại xem mình thật sự muốn đi hướng nào 🧭🌫️",
  "Muốn biết mình giỏi gì thì đừng ngồi trong phòng đoán. Thử làm vài thứ mới, coi thứ nào làm hoài mà mình vẫn thấy đỡ chán nhất thì theo 🚀✨",
  "Bà hay tự áp lực là tại lấy cảnh hậu trường lộn xộn của mình đi so với mấy tấm hình đẹp nhất người ta đăng lên mạng đó 📱🎭",
  "Xuất phát điểm bình thường hay đang ở trọ nhỏ cũng chẳng sao hết. Miễn bà sống tử tế và biết tự chăm sóc mình là đã rất sang rồi 👑🌷",
  "Đứng trước ngã rẽ: hướng nào hơi run vì mới mẻ thường giúp bà lớn lên, còn chọn chỉ vì sợ hãi thì dễ đứng yên một chỗ lắm 🛤️⚡",
  "Lúc nào cũng sợ thiếu tiền thì đầu óc hay co cụm lại, thấy cơ hội tốt cũng ngại không dám nắm á bà 💸🧲",
  "Đợi tới lúc 'sẵn sàng 100%' chắc đợi tới già luôn bà ơi. Cứ bắt tay vô làm trước đi, làm tới đâu tự tin mọc ra tới đó 🛠️🌟",
  "Chỗ làm nào suốt ngày nói xấu, dìm nhau thì bà cứ âm thầm học thêm kỹ năng rồi kiếm bến đỗ khác tử tế hơn nha 🦅💼",
  "Hay chần chừ chưa chịu làm nhiều khi không phải do lười đâu, mà tại sợ làm không hoàn hảo nên cứ né mãi á ⏳",
  "Chăm sức khỏe, học thêm thứ mình thích với giữ đầu óc nhẹ nhàng là mấy thứ đầu tư không bao giờ lỗ vốn nha bà 📈💖"
];

// 4. MÈO ĐEN CHẢNH CHỌE & ĐÁNG YÊU
const CAT_POOL_CUTE_SASSY = [
  "Meo~ Gãi đúng chỗ ngứa dưới cằm tui rồi! Lát xong việc nhớ nhắc Now mua súp thưởng cá ngừ cho tui nha 🐾🐟",
  "Chọt tui hoài dạ sen! Tui là mèo canh tiệm chứ bộ thú nhồi bông hả... nhma vuốt thêm cái nữa đi, cũng êm á 😻",
  "Rừ... rừ... Nghe tui kêu thấy dịu bớt chút nào chưa bà? Bấm cái nữa tui thả tim cho nè (｡･ω･｡)ﾉ♡",
  "Vuốt tui thì miễn phí, mà xem bài xong tâm sự với Now sau này cũng miễn phí 0đ trọn đời luôn á, lời quá trời 💝🐾",
  "Á nha! Chọt trúng cái bụng tui rồi! Tui không có mập nha, lông nó xù vậy thôi đó 😾✨",
  "Thấy đôi mắt vàng của tui hơm? Ban đêm sáng trưng, canh chừng mấy bà hay thức khuya suy nghĩ linh tinh đó 👀🌙",
  "Meo~ Hôm nay ngoài kia có ai làm bà bực mình hơm? Kể đi lát Now trải bài gỡ phụ cho 🐾🔥",
  "Ngồi canh cái web này từ sáng tới tối mỏi nhừ 4 cái chân ngắn luôn á, bà vuốt đầu thưởng cho tui một cái đi 🌷",
  "Nói nhỏ bà nghe: Now trên mạng viết bài sắc sảo vậy thôi chứ nói chuyện trực tiếp dịu dàng, ấm áp lắm luôn 🥺💖",
  "Meo~ Kéo tui đi đâu thì kéo, chứ đừng bỏ tui một mình ngoài rìa màn hình nha, tui buồn á 🐾😿",
  "Chạm nhẹ tay thôi sen, rớt cái mũ trên đầu tui bây giờ! Sáng nay mới năn nỉ Now đội cho đó 🎩✨",
  "Tui vừa bấm quẻ bằng chân mèo: Quẻ báo hôm nay bà sắp trút được một cục đá nặng trong lòng đó nha 🎉🐾",
  "Bà bấm tui miết luôn á? Tính thử xem tui có bao nhiêu câu để nói đúng hơm, còn nhiều lắm nha 😼🐾",
  "Ghé nhà Now thì cứ thả lỏng đi bà, ngoài kia mệt bao nhiêu bỏ hết ngoài cửa nha 🛋️✨",
  "Người ta nuôi mèo tốn tiền mua đồ chơi, còn Now nuôi tui chỉ tốn công nghe tui mách xem nay có ai đang buồn thôi 😹💌",
  "Bộ lông đen của tui chuyên hút mấy chuyện xui xẻo với bực mình đó bà. Chạm một cái xả xui liền nè 🌌🐈‍⬛",
  "Bà cứ chạm thoải mái đi, tui hiền khô à, không có biết cào khách đâu ( ˘ ³˘)♥",
  "Meo~ Cứ vài lần bà vuốt là tui lén rút tặng bà 1 lá bài Tarot miễn phí đó, thử bấm tiếp coi 🎴🐾",
  "Nãy giờ lướt web mà mặt hơi căng thẳng nha! Thả lỏng vai ra, cười nhẹ một cái coi nào bà ơi 😊🌸",
  "Ai bảo mèo đen là xui? Mèo đen nhà Now chỉ mang vía sáng suốt với nhẹ lòng tới cho bà thôi nha 🍀🐾",
  "Nhìn tui nhỏ xíu vậy thôi chứ ngồi đây nghe đủ thứ chuyện tình cảm với công việc của thiên hạ rồi đó 😼",
  "Nếu bà đang nằm nghiêng lướt điện thoại thì coi chừng mỏi cổ nha, đổi tư thế nằm cho êm đi rồi đọc tiếp 🛌📱"
];

// 5. DẪN ĐƯỜNG ĐẶT LỊCH (GỌN, THẬT, KHÔNG NHẮC IPHONE HAY AI)
const CAT_POOL_GUIDE_BOOKING = [
  "Bà ngại gọi trực tiếp hả? Chọn 'Voice Note 2 chiều' ở Bước 1 nha, vừa nằm đắp chăn vừa gửi voice tâm sự riêng tư cực kỳ 🎙️🛌",
  "Còn muốn nói chuyện trực tiếp gỡ rối liền và có video ghi lại để nghe sau thì chọn 'Gọi Google Meet' nha bà 💻✨",
  "Ở nhà Now không có bắt đặt cọc trước đâu. Nói chuyện tới khi bà thấy thông suốt, nhẹ lòng mới dừng đồng hồ tính phí ⏳💝",
  "Bà bấm mở Hộp Thư Feedback coi thử đi, toàn ảnh chụp tin nhắn thật của khách sau khi xem bài xong á, đọc ấm lòng xỉu 📱🔥",
  "Mấy bài viết trên Threads của Now toàn mấy chục tới 200K view, bà bấm mở Tạp Chí Tâm Thức đọc thử vài bài là hiểu gu liền 🧵📖",
  "Chưa biết chọn bao nhiêu phút hả? Kéo thử thanh trượt ở dưới đi bà, kéo tới đâu tui gợi ý xem hợp với chuyện gì tới đó liền 🎚️🐾",
  "Nhớ chạm chọn mấy chủ đề ở Bước 2 (Tình cảm, Công việc, Vòng lặp...), lát bấm Đặt lịch nó tự chép sẵn cho bà khỏi gõ lại 📋✨",
  "Góc trên bên trái có nút Menu kìa bà, bấm vô là nhảy thẳng tới mục bà cần coi luôn cho lẹ 🧭",
  "Góc trên bên phải có cờ Việt Nam 🇻🇳 với cờ Anh 🇬🇧, bấm phát là đổi ngôn ngữ cả trang luôn á 🌍",
  "Xem bài xong Now gửi lại đủ ảnh chụp trải bài kèm file ghi âm riêng, sau này buồn buồn mở nghe lại vẫn thấm 💌🎧",
  "Chuyện dài hay rối cỡ nào cũng đừng ngại kể nha bà. Now nghe quen cả mấy nghìn giờ rồi, cứ kể tới đâu tụi mình gỡ tới đó 🤝💖",
  "Ở Now là trò chuyện 1:1 người thật việc thật, lắng nghe kỹ câu chuyện của riêng bà chứ không nói mấy câu chung chung sáo rỗng đâu 🕯️",
  "Bà không cần đưa tên thật, ngày sinh hay ảnh mặt gì hết nha. Riêng tư tuyệt đối luôn 🔒✨",
  "Trong Hộp Thư Feedback có 2 tab lận: 1 bên là ảnh chụp tin nhắn khách gửi, 1 bên là hồi âm mới nhất cập nhật trực tiếp từ web ⭐",
  "Nhiều bà sợ chưa biết đặt câu hỏi sao thì khỏi lo nha. Bà chỉ cần kể sơ chuyện đang vướng, Now sẽ tự dẫn dắt cùng bà 🕯️🌷",
  "Lúc bấm nút Đặt lịch qua Messenger hay Instagram, nội dung tự chép sẵn rồi, qua khung chat bà chỉ việc Dán rồi gửi thôi ⚡📲",
  "Dòng chữ chạy ở mục Feedback là hồi âm thật của khách vừa xem xong gửi về đó, bà rê chuột vào là nó dừng lại cho đọc nha 🕊️💌"
];

// 6. THEO KHUNG GIỜ TRONG NGÀY
const CAT_HOURLY_DIAGNOSTICS = {
  dawn: [
    "Sáng sớm rồi nè bà ơi! Hít sâu một hơi, chuyện cũ hôm qua bỏ lại sau lưng cho ngày mới nhẹ nhàng nha ☀️🌱",
    "Chào buổi sáng bà đẹp! Nhớ uống ly nước ấm cho tỉnh người rồi hẵng làm việc nghen ☕🐾",
    "Dậy sớm vầy là chuẩn bị đi học, đi làm hay trằn trọc cả đêm chưa ngủ được dạ bà? Thương mình một chút nha 🥺🌅",
    "Sáng sớm mát mẻ lắm, mở cửa sổ hít chút gió trời cho đầu óc thoáng ra nha bà 🌤️🍃"
  ],
  morning: [
    "Đang ngồi chỗ làm hay trên lớp mà đầu óc cứ trôi đi đâu đúng hơm? Thở đều lại rồi làm từng việc một nha 💻🌤️",
    "Sáng ra mà việc dí quá thì nghỉ mắt 5 phút ngó tui nè, đừng để căng thẳng quá nha bà 🐱✨",
    "Giữa buổi sáng rồi, thẳng lưng lên, thả lỏng hai bờ vai đang gồng cứng ra nào bà ơi 🧘‍♀️💛",
    "Nếu sáng nay thấy nặng lòng vì một tin nhắn chưa thấy trả lời, cứ cất điện thoại làm việc của mình trước đi nha 📵💪"
  ],
  noon: [
    "Tới giờ ăn trưa rồi bà ơi! Có buồn chuyện gì cũng phải ăn no cái bụng trước, để đói dễ nghĩ quẩn lắm á 🍱🥢",
    "Chợp mắt nghỉ trưa 15-20 phút đi bà, chiều còn có sức mà tỉnh táo 🔋💤",
    "Trưa nay ăn gì ngon hơm bà? Đừng uống mỗi ly trà sữa trừ cơm nha, tui nhìn thấy hết đó 🧋😾",
    "Giờ nghỉ trưa yên tĩnh vầy mà mở Tạp Chí Tâm Thức của Now đọc vài bài là hợp cực kỳ luôn 🧵✨"
  ],
  afternoon: [
    "Tầm 2-4h chiều hay tụt năng lượng lắm, thèm ngọt thì ăn miếng bánh rồi làm tiếp nha bà 🍰🐾",
    "Sắp hết giờ làm rồi, cố thêm chút nữa thôi! Tối về thả lỏng hết ra rồi tâm sự với Now nha 🌇✨",
    "Chiều nắng dịu rồi, trong lòng còn chuyện gì cấn từ sáng tới giờ thì đặt lịch tối gỡ luôn cho nhẹ đầu ⏳💌",
    "Uống thêm ngụm nước đi bà ơi, nhìn màn hình từ trưa tới giờ khô mắt rồi kìa 💧👀"
  ],
  evening: [
    "Về tới nhà rồi thì bỏ hết mệt mỏi ngoài đường lại đi nha, ở đây bà cứ thoải mái nói thật lòng mình 🛋️💖",
    "Ăn tối chưa bà? Nếu lòng còn vướng chuyện gì thì kéo xuống chọn số phút nhắn Now nghen 🍲✨",
    "Buổi tối là giờ của riêng bà đó, đừng mang chuyện bực mình ở công ty hay người không xứng lên giường ngủ cùng nha 🛁🌙",
    "Tầm tối vầy bật Voice Note 2 chiều, vừa nằm lăn trên nệm vừa kể chuyện với Now là nhẹ người liền 🎙️🕯️"
  ],
  latenight: [
    "Đêm xuống là lúc đầu óc hay tự suy diễn nhất luôn đó! Tắt bớt đèn, đắp chăn ấm đi tui canh cho 🌙🕯️",
    "Khuya rồi mà vẫn lướt điện thoại thở dài... Đừng ôm một mình nữa, nhắn Now một tiếng cho nhẹ lòng nha bà 📱🥺",
    "Ban ngày cười nói tỉnh bơ, tới lúc tắt đèn nằm xuống nước mắt mới trào ra đúng hơm? Lại đây tui ôm một cái nè 🫂🖤",
    "Sau 10h đêm đầu óc hay phóng đại nỗi buồn lắm. Khoan vội nhắn tin bốc đồng cho người cũ giờ này nha bà 🛑🌙"
  ],
  witching: [
    "Lại mất ngủ nữa hả bà? 1-3h sáng trằn trọc khó chịu quá thì chọn ca '🌙 Cú Đêm (0h–4h)' Now thức nghe cùng nè 🌙🦉",
    "Đêm khuya thanh vắng dễ thấy tủi thân lắm. Đừng lo, có tui với Now ở đây nghe bà kể mà 🕯️🖤",
    "Giờ này ngoài kia ngủ hết rồi, chỉ còn mấy tâm hồn nhiều chuyện trong lòng mới thức thôi... Tự ôm mình một cái nha bà 🥺🫂",
    "3h sáng mắt vẫn mở thao láo nghĩ chuyện tương lai... Đặt ca Cú Đêm hoặc giữ lịch sáng mai gỡ cho nhẹ rồi ngủ nha 🌌💤"
  ]
};

// 7. PHẢN XẠ BẤM LIÊN TỤC / ĐỔI TAB / KÉO THẢ
const CAT_SPAM_CLICK_REACTIONS = [
  "Ui trời! Bấm gì mà nhanh như gõ trống vậy bà, tui chóng mặt muốn rớt hai con mắt ra ngoài luôn rồi 😵‍💫🐾",
  "Ê nha! Chọt hoài tui xòe móng cào nhẹ cái màn hình bây giờ đó nha sen 😾⚡",
  "Biết bà cưng tui rồi nhma bấm từ từ thôi, để dành tay kéo xuống đặt lịch với Now đi chứ 😹💖",
  "Nhột quá bà ơi! Chọt trúng cọng râu của tui rồi kìa 🐱",
  "Báo công an phường bây giờ nha! Tội danh: nựng mèo quá liều quy định 🚨😹",
  "Bấm nhanh cỡ này chắc lúc nhắn tin cãi nhau với người yêu gõ phím lẹ lắm luôn đúng hơm?! ⌨️🔥",
  "Thôi tui đầu hàng! Tặng bà 100 điểm dễ thương, giờ tha cho cái đầu tròn của tui đi 🏳️😻",
  "Chọt thêm cái nữa là tui đòi thu phí 1 bịch hạt với 3 thanh súp thưởng đó nha 🐟💰"
];

const CAT_RETURN_TAB_REACTIONS = [
  "Hí bà! Đi lướt Facebook, TikTok một vòng xong quay về đây với tui rồi hả? Bắt quả tang nha 👀📱",
  "Bà vừa đi đâu đó? Tui ngồi canh màn hình chờ bà sốt cả ruột, tưởng quên mất nhà Now luôn rồi chứ 🐾😿",
  "Vừa nhảy qua Messenger coi người ta có online không rồi mới quay lại đúng hơm? Khai thật đi 🔍😼",
  "Ngoài kia ồn quá rồi thì quay về góc nhỏ này uống miếng nước, gỡ rối cùng Now nha 🍵✨",
  "Người đẹp quay lại rồi! Tui vẫn ngồi yên đây đợi bà nè 🕯️💖"
];

const CAT_DRAG_LAND_REACTIONS = [
  "Hạ cánh an toàn! Ngồi góc này rộng rãi thoáng mát, duyệt luôn 🐾✨",
  "Phù~ Bay một vòng muốn rớt cái mũ luôn á sen! Chỗ này êm nè 😻🎩",
  "Đặt tui ở đây rồi thì nhớ kéo xuống chọn số phút đặt lịch với Now nha bà 🐾💖",
  "Góc này nhìn rõ hết trơn luôn, bà cứ tự nhiên xem tiếp nha 👀🌟",
  "Cảm ơn sen bế tui qua chỗ mới nha, đứng mãi góc kia mỏi hết cả 4 chân 🐾🛋️",
  "Chốt chỗ ngồi mới! Cần tui chỉ mục nào cứ chạm nhẹ đầu tui nha 🧭🐱"
];

// 8. THOẠI TIẾNG ANH TỰ NHIÊN (NON-AI, NO IPHONE)
const CAT_POOL_EN_CLICK = [
  "Meow~ Right under the chin! That's the sweet spot. Don't forget my tuna treats later! 🐾🐟",
  "Drop the 'I'm totally fine' act, bestie. You might fool everyone else, not this black cat! 🧠✨",
  "Caught you thinking about checking their profile again! Put the phone down, save your peace 🛑😿",
  "No reply IS a reply. Stop making excuses for someone who keeps leaving you hanging 🕯️",
  "Overthinking usually just means you got hurt before and your mind is trying to stay safe. Let's unpack it gently 🧠",
  "Once you stop rushing to find someone, you relax—and that's when the right people actually notice you ✨🌺",
  "No deposit needed here. We talk until your chest feels lighter, then stop the clock ⏳💖",
  "One reading makes us friends for life—free venting anytime you have a rough night 🤝🌙",
  "Shy about live calls? Pick Two-Way Voice Notes in Step 1—stay under your blanket and talk at your own pace 🎙️🛌",
  "Quick tip: being hungry makes every problem feel twice as heavy. Grab a warm snack before spiraling 🍰🐾",
  "Whatever fear you keep avoiding usually ends up quietly steering your choices. Naming it takes its power away 🔮🕯️",
  "Don't stay somewhere draining just because you already spent years there. Better to step out now than lose more time ⏳✂️",
  "Half the pain in a blurry situationship is them giving 10% while your head fills in the other 90% 🎨🌫️",
  "Someone who truly cares won't leave you up at 2 AM guessing where you stand 💡💖",
  "Open the Feedback Hub to read 45 real client chat screenshots and honest notes from people who sat right where you are 📱⭐",
  "Prefer talking face-to-face? Pick Google Meet in Step 1—you'll get a private recording to rewatch later 💻🎧",
  "No real name, birthday, or face photo needed. Just a real human listening and reading with you 🔒✨",
  "You're not broken—you're just tired from holding everything in for too long 🌱"
];

const THREADS_POST_COMMENTARY = {
  0: [
    "Đọc bài này thấm ha bà? Người chín chắn không bao giờ chê bai người khác chỉ để tỏ ra mình giỏi hơn 🌿✨",
    "Ở cạnh người tôn trọng sự khác biệt của bà luôn thấy dễ thở nhất luôn á 🛋️💖"
  ],
  1: [
    "Đoạn một người im lặng chiến tranh lạnh, một người cuống lên... nghe nhói ha bà 💔🧊",
    "Lúc vui thì dễ hợp, lúc đụng chuyện mà bỏ mặc nhau mới là thứ làm tình cảm nguội nhanh nhất 🛑⚡"
  ],
  2: [
    "Thiệt luôn á, cứ chăm cho mình vui vẻ, rạng rỡ trước đi rồi người tử tế tự khắc tới 🌺🦋",
    "Lúc bà bận thương mình là lúc bà cuốn hút nhất luôn đó 👑💅"
  ],
  3: [
    "Hèn gì mấy hôm buồn buồn tự dưng thèm đồ ngọt muốn xỉu ha bà 🍰😹",
    "Buồn quá cứ ăn tô gì nóng nóng trước đi nha, ấm bụng là đầu óc đỡ căng liền 🍲"
  ],
  4: [
    "Đi mãi một lối cũ thì khó gặp người mới thiệt á. Cuối tuần thử ghé quán lạ coi sao bà 🛵✨",
    "Đổi chút thói quen hằng ngày là tự nhiên thấy đời có thêm gió mới liền ☕🧭"
  ],
  5: [
    "Có mấy chuyện chưa tới liền đôi khi lại là may đó bà, để mình có thêm thời gian vững vàng hơn ⚡🛡️",
    "Chưa thành lúc này không có nghĩa là hết cửa, cứ bình tĩnh đi tiếp nha 🕯️🌟"
  ],
  6: [
    "Vừa muốn yêu mà vừa sợ đau nên cứ dựng hàng rào lên... thương ghê 🥺🦔",
    "Bà không có kén đâu, chỉ là lòng bà đang muốn chắc chắn an toàn trước khi mở cửa lại thôi 🛡️💖"
  ],
  7: [
    "Muốn biết mình hợp gì thì cứ làm thử coi việc nào mình chịu kiên nhẫn được lâu nhất á 🔨🔥",
    "Đừng ngồi đoán hoài bà ơi, cứ thử va vấp chút là rõ liền 💎🐾"
  ],
  8: [
    "Chuẩn luôn! Ở trọ nhỏ chỉ là điểm xuất phát, đâu có gì cấm bà tự thương mình đàng hoàng đâu 👑🌷",
    "Sống gọn gàng, tử tế với bản thân thì ở đâu cũng thấy sang hết á ✨💎"
  ],
  9: [
    "Đúng thời điểm là khi lòng bà sẵn sàng và bà chịu bước ra ngoài gặp gỡ đó nha 📡🌸",
    "Ở lì trong phòng trùm chăn hoài thì duyên mới cũng khó tìm thấy cửa gõ lắm bà 🏹😹"
  ],
  10: [
    "Thấy mình lơ lửng, chai cảm xúc nhiều khi do mệt quá nên lòng tự nghỉ tạm thôi. Đừng tự trách nha 🥺🔋",
    "Nhạy cảm không phải tật xấu đâu, chỉ cần bà cho mình nghỉ ngơi nhiều hơn một chút 🕊️💖"
  ],
  11: [
    "Cái vòng nghĩ đi nghĩ lại tới nhức đầu luôn... bệnh chung của mấy bà hay để ý kỹ đó 😵‍💫🌀",
    "Thấy mình bắt đầu nghĩ quẩn thì dừng lại, hít sâu 3 cái rồi nhắn Now gỡ chung cho khỏe nha 🧘‍♀️✨"
  ]
};

const CAT_GOSSIP_STORIES = [
  "Kể bà nghe chuyện vui: bữa trước có bà khách vừa khóc vừa xem bài, nghe Now nói trúng phóc quá tự dưng bật cười sặc nước luôn 😹🥤",
  "Hồi sáng tui lén gặm góc bộ bài mới của Now bị phạt úp mặt vào tường 15 phút, quê xệ luôn á 😿📦",
  "Now trên mạng viết bài điềm tĩnh sắc bén vậy thôi chứ ở nhà nựng tui toàn nói giọng em bé sến rện à 😹🍼",
  "Hôm qua có bà khách xem xong nhẹ lòng quá gửi tặng tui hẳn 2 hộp súp cá hồi, ăn no căng bụng 🐟✨",
  "Nghe đồn ai chạm vô chân tui 7 lần hôm nay là tuần này có tin vui bất ngờ đó nha, thử coi 🐾🔮",
  "Nhiều bà hỏi mèo đen có biết coi bói không? Tui không biết bói, tui chỉ thấy mấy bà hay tự làm khổ mình vì mấy chuyện đáng lẽ buông sớm được á 😼📜",
  "Mấy ca đặt khung Cú Đêm (0h - 4h) lúc đầu khóc sướt mướt, sáng hôm sau toàn nhắn khoe ngủ một giấc tới trưa ngon lành luôn 🌙✨",
  "Khách nhà Now đa phần bên ngoài nhìn mạnh mẽ, tự lo hết mọi thứ, chỉ tới lúc ngồi đây mới chịu thả lỏng kể hết lòng mình 🥺🫂",
  "Lúc bà vừa bấm mở trang là tui đã thấy có tâm hồn đang cần gỡ rối ghé chơi rồi nè 🔔🌸",
  "Hồi trước có anh kia vào hỏi xem người yêu cũ có quay lại không, bài ra khuyên lo sự nghiệp đi, ảnh nghe theo giờ lên chức luôn rồi đó 💼🚀"
];

window.NOWNOW_CAT_V3_DATA = (function() {
  const POOL_ROYAL_COMEDY = [
    "Meo~ Gãi đúng chỗ dưới cằm tui rồi! Lát xem bài xong nhớ nhắc Now thưởng tui 2 thanh súp cá ngừ nha 🐾🐟",
    "Tui là mèo canh tiệm đàng hoàng chứ bộ thú nhồi bông hả mà chọt hoài... nhma nựng tiếp đi, cũng êm á 😻✨",
    "Lương tháng của tui ở tiệm Now là 3 bữa hạt với quyền được nằm đè lên bộ bài lúc Now đang bận đó 😹🎴",
    "Tui bấm quẻ bằng chân mèo rồi: hôm nay bà sắp trút được cục đá nặng trong lòng, còn tui sắp được ăn pate 🎉🐾",
    "Á nha! Chọt trúng bụng tui rồi! Không có mập đâu, lông mùa này nó dày lên vậy thôi á 😾❄️",
    "Bộ lông đen của tui chuyên hút mấy chuyện xui xẻo ra khỏi đời bà đó, chạm một cái xả xui liền nè 🌌🐈‍⬛",
    "Ngồi canh web từ sáng tới tối mỏi hết 4 cái chân ngắn rồi, bà thương tui thì kéo xuống đặt lịch với Now đi nha 😿🛋️",
    "Thấy đôi mắt vàng của tui hơm? Ban đêm sáng trưng, canh chừng mấy bà hay thức khuya nghĩ quẩn đó 👀🔦",
    "Người ta nuôi mèo tốn tiền mua đồ chơi, Now nuôi tui chỉ tốn công nghe tui mách xem nay có ai đang buồn thôi 😹💌",
    "Chạm nhẹ tay thôi sen, rớt cái mũ lễ hội trên đầu tui bây giờ! Sáng năn nỉ mãi Now mới đội cho đó 🎩✨",
    "Nãy có con bướm bay ngang định vồ mà nhớ đang trong ca trực nên phải ngồi im giữ dáng nè 🦋😼",
    "Ai bảo mèo đen là xui là chưa gặp tui rồi! Tui chỉ mang vía sáng suốt với nhẹ lòng tới cho bà thôi nha 🍀🐾",
    "Nãy giờ lướt web mà nhíu mày căng quá nha bà! Thả lỏng mặt ra cười nhẹ một cái coi nào 😊🌸",
    "Đang nằm nghiêng lướt điện thoại thì đổi tư thế đi bà, coi chừng mỏi cổ á 🛌📱",
    "Tui vừa ngáp một cái, không phải chán bà đâu, tại góc nhỏ này yên ấm quá làm buồn ngủ dễ chịu á (￣o￣) zzZ",
    "Ghé nhà Now thì cứ bỏ hết gánh nặng ngoài cửa đi bà, ở đây chỉ có lắng nghe thôi 🛋️⚡",
    "Hôm qua tui lỡ nhảy lên bàn phím gõ bậy mấy chữ, ai dè khách khen dễ thương làm tui phổng mũi tới sáng ⌨️😹",
    "Hôm nay miễn phí nựng đầu trọn gói cho tất cả mấy bà ghé NowNow Tarot nha, chạm thoải mái đê~ 👑💖",
    "Mỗi lần bà thở dài là râu tui lại rung lên liền. Có chuyện gì ấm ức kể ra đi để Now gỡ phụ 📡🐱",
    "Lâu lâu cho phép mình nghỉ ngơi vô lo một xíu như con mèo nằm phơi nắng đi bà, bắt đầu óc chạy miết sao chịu nổi ☀️🐾"
  ];

  const POOL_LOVE_ROAST = [
    "Bắt quả tang định thoát ra vào coi trang cá nhân người ta nữa đúng hơm?! Dừng lại ngay, coi xong lại buồn thêm đó 🛑😿",
    "Không trả lời tin nhắn chính là câu trả lời rõ nhất rồi bà ơi. Đừng tự kiếm lý do 'chắc ảnh bận họp' bào chữa giùm người ta nữa 📱💔",
    "Cứ chăm cho cuộc sống của mình vui vẻ, rạng rỡ trước đi bà, tự khắc người xứng đáng tìm tới 🌺🦋",
    "Đi ăn đi chơi lúc vui thì hợp dễ òm. Coi lúc cãi nhau họ có chịu ngồi xuống nói chuyện tử tế với bà không mới quan trọng ⚖️🔥",
    "Khi nào bà hết sốt ruột chuyện có người yêu, lúc đó thần thái bà thoải mái hẳn, tự nhiên gặp đúng người hợp vía à ✨👑",
    "Người thật lòng thương bà sẽ không để bà phải đi hỏi khắp nơi xem họ có thương mình không đâu 💡💖",
    "Mệt nhất của kiểu mập mờ là người ta cho bà chút hy vọng lửng lơ, còn bao nhiêu kỳ vọng còn lại là bà tự vẽ thêm trong đầu 🎨🌫️",
    "Lúc họ cô đơn thì nhắn ngọt xớt, lúc bà cần thì biến mất tăm... Tỉnh táo lên nha bà, họ chỉ tìm tới lúc rảnh thôi 🍞🚨",
    "Cãi nhau xong im lặng bỏ mặc bà tự dằn vặt mấy ngày liền không phải điềm tĩnh đâu, mà là né tránh trách nhiệm đó 🧊🛑",
    "Ở cạnh ai mà lúc nào cũng phải rón rén lựa lời vì sợ họ giận thì mệt mỏi lắm, đâu còn là yêu đương nữa 🥺🥀",
    "Người yêu cũ im bặt mấy tháng rồi quay lại nhắn tin... Khoan vội mềm lòng, coi họ có thật sự thay đổi chưa đã nha 📻🔍",
    "Tim đập mạnh lúc ở cạnh ai đó chưa chắc là hợp đâu bà, nhiều khi là do mình đang bất an sợ mất họ đó 💓⚠️",
    "Bà đang thương con người thật của họ bây giờ, hay thương cái hình mẫu mà bà hy vọng tương lai họ sẽ đổi vì bà? 💭🪞",
    "Ngày nào cũng đi đúng một lịch trình cũ thì khó gặp nhân tố mới lắm. Cuối tuần thử đổi quán cafe ngồi coi sao bà 🛵✨",
    "Thấy người ta đăng story buồn vu vơ cái bà lại tưởng viết cho mình đúng hơm? Tỉnh lại đi bà ơi, có khi họ buồn chuyện khác á 😹",
    "Đừng tự biến mình thành chỗ dựa miễn phí cho một người chưa chịu lớn rồi nghĩ đó là hy sinh vì tình yêu nha bà 🚫"
  ];

  const POOL_CBT_JUNG_WITTY = [
    "Đừng gồng kiểu 'tui ổn, sao cũng được' nữa bà ơi. Giấu thiên hạ được chứ sao qua mắt được con mèo này 🐾",
    "Hay suy nghĩ nhiều là do hồi trước từng bị đau nên giờ đầu óc cứ phải phòng xa trước thôi. Mệt quá thì để Now gỡ cùng nha 🕯️",
    "Hay sợ làm người khác buồn nên toàn tự nuốt ấm ức vô lòng đúng hơm? Tập thương mình trước một chút đi bà 🌱💖",
    "Không phải bà vô cảm đâu, tại trước giờ nhạy cảm quá nên lòng tự đóng bớt lại cho đỡ mệt thôi 🧠",
    "Có mấy chuyện bị khựng lại không phải do bà xui, mà do lúc này nó chưa hợp với nhịp của bà thôi 🔮",
    "Thứ làm bà kiệt sức nhất không phải chuyện đã xảy ra, mà là đêm nào bà cũng tự tua lại nó cả trăm lần trong đầu á 🌙",
    "Nỗi sợ nào càng giấu kín không dám đối diện, nó càng âm thầm kéo bà đi vòng vòng hoài luôn 🕯️🐾",
    "Đừng vì tiếc 1-2 năm đã bỏ ra mà ráng chịu thêm mấy năm nữa ở chỗ làm mình buồn nha bà ⏳✂️",
    "Đôi khi bà nhớ một người không phải vì còn yêu nhiều, mà chỉ vì chưa quen cảnh thiếu họ mỗi ngày thôi 🌊",
    "Đói bụng là đầu óc hay nghĩ tiêu cực lắm á. Hôm nào tụt mood cứ ăn món gì ấm nóng trước rồi hẵng suy nghĩ nha 🍲🐾",
    "Linh cảm thật nó êm lắm, còn nỗi lo thì lúc nào cũng ồn ào giục bà phải cuống lên ngay lập tức 🧘‍♀️🔮",
    "Bà đâu cần phải đóng vai phụ hoàn hảo trong chuyện của ai. Lo cho cuộc sống của bà trước đi đã 👑"
  ];

  const POOL_GOSSIP_AND_LIFE = [
    "Bữa trước có bà khách vừa khóc vừa xem bài, nghe Now đọc trúng phóc quá tự dưng bật cười sặc nước luôn 😹🥤",
    "Hồi sáng tui lén gặm góc bộ bài mới của Now bị phạt úp mặt vào tường 15 phút, quê xệ luôn á 😿📦",
    "Now trên mạng nói chuyện điềm tĩnh sắc bén vậy thôi chứ ở nhà nựng tui toàn nói giọng em bé sến rện à 😹🍼",
    "Hôm qua có bà khách xem bài xong nhẹ lòng quá gửi tặng tui hẳn 2 hộp súp cá hồi, ăn no căng bụng 🐟✨",
    "Nghe đồn ai chạm vô chân tui 7 lần trong hôm nay là tuần này có tin vui bất ngờ đó nha 🐾🔮",
    "Khách nhà Now toàn mấy người bên ngoài nhìn mạnh mẽ giỏi giang, tới lúc ngồi đây mới chịu thả lỏng kể hết lòng mình 🥺🫂",
    "Hôm nọ có anh kia vào hỏi người yêu cũ có quay lại không, bài khuyên tập trung làm ăn đi, ảnh nghe theo giờ lên chức luôn rồi 💼🚀",
    "Ở trọ nhỏ hay xuất phát điểm bình thường cũng chẳng sao, bà vẫn có quyền tự chăm sóc mình thật tử tế nha 👑🌷",
    "Now xem bài 1:1 trực tiếp bằng trực giác và trải nghiệm thật, không bao giờ đọc văn mẫu hay nói chung chung đâu 🕯️"
  ];

  const EN_TAROT_MINI = [
    "🎴 <b>The Fool:</b> Don't let old fears hold you back. Take one small step into something new 🌱✨",
    "🎴 <b>The Magician:</b> You already have what it takes. Stop second-guessing yourself and start 🪄🔥",
    "🎴 <b>The High Priestess:</b> Deep down you already know the answer. Trust that first quiet gut feeling 🌙🔮",
    "🎴 <b>The Empress:</b> Pull your energy back and take care of yourself first. Good things follow when you feel whole 👑🌷",
    "🎴 <b>The Emperor:</b> Being kind doesn't mean letting people walk over you. Time to set clearer boundaries 🛡️⚡",
    "🎴 <b>The Lovers:</b> Don't choose out of loneliness. Choose what actually brings you peace 💞⚖️",
    "🎴 <b>The Chariot:</b> Once you decide to move forward, keep going—looking back only slows you down 🐎🌟",
    "🎴 <b>Strength:</b> Real strength isn't pretending you're fine; it's being honest when you're hurting 🦁💖",
    "🎴 <b>The Hermit:</b> Tune out the noise for a bit. A quiet honest talk will clear the fog 🏮🌌",
    "🎴 <b>Wheel of Fortune:</b> This stuck chapter is wrapping up. Change one small daily habit to shake things up 🎡✨",
    "🎴 <b>The Tower:</b> The truth stings at first, but it beats staying in an illusion. Clearer days are ahead ⚡🏰"
  ];

  const EN_GOSSIP = [
    "🤫 <b>Behind the scenes:</b> Now looks super calm online, then baby-talks me in the cheesiest voice at home 😹🍼",
    "🤫 <b>Behind the scenes:</b> A client felt so relieved after a late-night reading they sent me 2 boxes of salmon treats 🐟✨",
    "🤫 <b>Behind the scenes:</b> Rumor has it tapping my paws 7 times brings a nice surprise text this week 🐾🔮",
    "🤫 <b>Behind the scenes:</b> Changing up your usual routine—even trying a new café—often brings unexpected luck 🧭✨"
  ];

  const CAT_POOL_INDOOR_HOME = [
    "Bà thấy cô gái nhỏ đang ngồi bên bàn Tarot dưới khung cửa sổ kia hơm? Now đang chạm tay vào 3 lá bài chuẩn bị trải cho khách đó 🔮🌙",
    "Tối nào Now cũng thắp nến bên bàn dưới cửa sổ, ngồi yên lặng gỡ từng nút thắt cho mấy bà 🕯️🃏",
    "Nhìn bóng lưng nhỏ xíu của Now dưới ánh trăng thương ghê hơm? Ngoài đời mảnh mai vậy chứ nghe biết bao nhiêu tâm sự của khách đó 🌙🫂",
    "Tui nằm sưởi bên bếp lửa, Now thì ngồi ngắm trăng ngoài cửa sổ... Căn phòng nhỏ này lúc nào cũng yên ấm lắm 🎬✨",
    "Nhìn mái tóc dài cài nơ của Now dưới cửa sổ kìa, nãy giờ ngồi ngắm sao suy tư cả buổi chưa chịu đi ngủ luôn 🌌🎀",
    "Mấy đêm 2-3 giờ sáng, Now vẫn ngồi đúng chiếc ghế đó nghe Voice Note của khách Cú Đêm, còn tui cuộn tròn dưới chân giữ ấm 🦉🕯️",
    "Có bao giờ bà giống cô gái nhỏ dưới khung cửa sổ kia không? Ngồi một mình trong đêm yên tĩnh tự hỏi lòng mình thật sự muốn gì... 🌙💭",
    "Hễ thấy Now ngồi im bên cửa sổ lâu quá là tui lại lon ton nhảy lên đùi kêu 'meo~' kéo Now về thực tại liền 🐾💝",
    "Ánh trăng chiếu qua ô cửa vòm lên vai áo Now đẹp ha bà! Ở góc nhỏ này không có phán xét, chỉ có lắng nghe thôi 🪟✨",
    "Now bảo ngồi cạnh cửa sổ ngắm trăng đầu óc trong trẻo hơn lúc trải bài. Còn tui thấy nằm gần bếp lửa ấm bụng hơn nhiều 🔥😹",
    "Nói nhỏ bà nghe: trên Threads viết bài sắc bén vậy thôi chứ tắt máy quay sang nựng tui toàn giọng em bé sến rện 😹🍼",
    "Hôm qua tui lén nhảy lên bàn giẫm trúng lá The Tower lúc Now đang trải bài, làm Now hết hồn tưởng điềm gì, ai dè tui đi đòi pate 🐾🃏",
    "Now có tật hễ khách kể chuyện buồn là ngồi thở dài theo, xong quay qua ôm tui siết chặt cứng như gối ôm luôn 🫂😹",
    "Cứ mỗi lần có khách xem xong nhẹ lòng là tui lại được thưởng 1 thanh súp cá hồi. Nên bà đặt lịch là tui cũng vui lây đó nha 🐟✨",
    "2 giờ sáng tui đang ngủ ngon bên bếp lửa mà nghe Now bật đèn trải bài ca Cú Đêm là tui cũng mở mắt ngồi hóng theo luôn 🦉👀",
    "Nãy tui với Now vừa tranh nhau chỗ nằm trên bàn: tui đòi nằm đè lên sổ ghi chép, kết quả tui thắng, nằm chễm chệ giữa bàn luôn 😼👑",
    "Mỗi lần Now ngồi viết bài Threads, tui hay nằm bên bếp lửa ngáp một cái rõ to để nhắc tới giờ khui pate tối rồi ⏰🥫",
    "Now hay gọi tui là trợ lý cấp cao, nghe oai ghê chứ việc chính của tui là nằm sưởi ấm cái thảm nhung với canh giờ ăn hạt thôi 🎓🐾",
    "Sáng nay tui lén gặm thử góc bộ bài mới xem có vị gì, bị Now bắt úp mặt vô tường 10 phút... quê muốn xỉu 😿📦",
    "Có bữa đọc feedback khách khen dễ thương quá, Now ngồi cười tủm tỉm một mình suốt cả chiều làm tui tưởng trúng số luôn á 🥰📱",
    "Hễ trời trở gió se lạnh là Now lại nhóm bếp lửa này lên, pha ly trà ấm rồi hai cô trò ngồi nghe nhạc chill tới khuya 🔥🍵",
    "Now dặn tui tiếp khách phải giữ dáng mèo đen huyền bí. Huyền bí được đúng 3 phút là tui lăn ngửa phơi bụng đòi gãi cằm liền 🙃😻",
    "Có hôm Now mải tư vấn quên giờ cho tui ăn tối, tui ngồi sát bếp lửa nhìn chằm chằm vô lưng... 5 phút sau có pate liền 😹",
    "Tui với Now chia việc rõ ràng: Now lo gỡ rối tâm lý, còn tui lo phần dễ thương với hút sạch chuyện buồn cho khách ghé thăm 🤝✨",
    "Meo~ Lướt tới cuối trang rồi thì ghé vô căn nhà gỗ này nghỉ chân xíu đi bà, ngoài kia gió lạnh lắm 🔥🏠",
    "Thấy cái lò sưởi góc phải cháy ấm hơm? Nằm duỗi 4 cái chân bên ánh lửa vầy bao nhiêu mệt mỏi tan hết trơn 🛋️🔥",
    "Ống khói nhà tui đang nhả trái tim bay lên trời kìa! Gửi hết bình an với sự sáng suốt tới cho bà nha ♥✨",
    "Nhìn qua khung cửa sổ bên trái kìa bà... Trăng khuyết treo giữa trời đêm, lòng bà hôm nay đã nhẹ đi phần nào chưa? 🌙💖",
    "Chưa vội đặt lịch thì bấm mấy ô ngay dưới ghé Threads với IG của Now chơi nha, ngày nào cũng có bài hay lắm 🌷📱",
    "Trên tường gỗ có khắc chữ NowNow Tarot kìa bà, góc này lúc nào cũng giữ sẵn ngọn lửa ấm đợi mấy tâm hồn nhiều tâm sự ghé về 🏡🕯️"
  ];

  const EN_CAT_INDOOR_HOME = [
    "Meow~ See that girl sitting by the arched window? That's Now, quietly watching the moon after a deep reading 🌙🪑",
    "Little secret: online Now is sharp and calm, at home she baby-talks me by the fireplace in the cheesiest voice ever 😹🍼",
    "Yesterday I stepped right onto The Tower card while Now was shuffling—she thought it was a big sign, I just wanted salmon treats 🐾🃏",
    "Whenever a late-night reading ends and the client feels lighter, I get a tuna treat. So booking literally feeds this cat 🐟✨",
    "Now tells me to look mysterious for guests... which lasts about 3 minutes before I roll over asking for chin scratches 🙃😻",
    "At 2 AM, Now often sits by that moonlit window listening to Night Owl voice notes while I keep her feet warm 🦉🕯️",
    "Come warm up by the fireplace! Look at the little hearts floating out of the chimney—sending calm your way ♥🔥",
    "Look at the crescent moon shining through the window... Has your heart started feeling a bit lighter tonight? 🌙💖",
    "Once I swished my tail and knocked 3 cards off the table—and they ended up answering the client's exact question 🎯🔮",
    "Not ready to book yet? Tap the cards below to hang out on NowNow's Threads & IG 🌷📱"
  ];

  return {
    POOL_ROYAL_COMEDY,
    POOL_LOVE_ROAST,
    POOL_CBT_JUNG_WITTY,
    POOL_GOSSIP_AND_LIFE,
    EN_TAROT_MINI,
    EN_GOSSIP,
    CAT_POOL_INDOOR_HOME,
    EN_CAT_INDOOR_HOME
  };
})();
