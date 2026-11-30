/* =========================================================================
   NOWNOW TAROT — KHO DỮ LIỆU THOẠI HOÀNG THƯỢNG MÈO ĐEN & 22 LÁ ẨN CHÍNH
   Tách riêng khỏi index.html để giảm dung lượng trang chính và tối ưu cache 4G.
   Đặt file này cùng thư mục với index.html và nownow-cat.json.
   ========================================================================= */

const catTarotMiniCards = [
  "🎴 <b>0. The Fool (Khởi Đầu Mới):</b> Đừng để nỗi sợ quá khứ trói chân bà nữa! Hãy cho phép bản thân bước một bước liều lĩnh ra khỏi vùng an toàn cũ kỹ nha 🌱✨",
  "🎴 <b>I. The Magician (Người Kiến Tạo):</b> Mọi nguồn lực bà cần đều đã nằm sẵn trong tay bà rồi. Ngừng nghi ngờ năng lực bản thân (Imposter Syndrome) và bắt đầu hành động thôi! 🪄🔥",
  "🎴 <b>II. The High Priestess (Trực Giác Tối Thượng):</b> Câu trả lời bà đang ráo riết đi tìm bên ngoài thực ra tiềm thức bà đã biết tỏng từ lâu. Lắng nghe linh cảm đầu tiên của mình nha 🌙🔮",
  "🎴 <b>III. The Empress (Nữ Hoàng Tự Thân):</b> Đã tới lúc thu hồi năng lượng đang rải khắp nơi về lại để cưng chiều chính mình! Khi cây nở hoa, ong bướm xịn tự khắc tìm tới 👑🌷",
  "🎴 <b>IV. The Emperor (Ranh Giới Vững Chãi):</b> Dịu dàng không có nghĩa là để ai muốn bước qua ranh giới của mình cũng được. Hãy thiết lập lại kỷ luật và nguyên tắc bảo vệ tâm hồn bà 🛡️⚡",
  "🎴 <b>V. The Hierophant (Sự Thấu Hiểu Cốt Lõi):</b> Đừng ép mình phải vừa vặn với cái khuôn tiêu chuẩn của người khác. Giá trị của bà nằm ở bản sắc riêng biệt không ai sao chép được 📖🕯️",
  "🎴 <b>VI. The Lovers (Lựa Chọn Tỉnh Thức):</b> Đừng đưa ra quyết định chỉ vì sợ cô đơn nhất thời. Hãy chọn nơi nào giúp hệ thần kinh của bà được thở phào bình yên nhất 💞⚖️",
  "🎴 <b>VII. The Chariot (Bứt Phá Vòng Lặp):</b> Cầm chắc dây cương lý trí và cảm xúc! Khi bà quyết tâm tiến về phía trước, không một bóng ma quá khứ nào kéo lùi được bà đâu 🐎🌟",
  "🎴 <b>VIII. Strength (Nội Lực Dịu Dàng):</b> Bản lĩnh thật sự không phải là gồng mình tỏ ra bất cần, mà là dám ôm lấy những yếu đuối đang run rẩy bên trong mình 🦁💖",
  "🎴 <b>IX. The Hermit (Khoảng Lặng Chiêm Nghiệm):</b> Tắt bớt tiếng ồn ngoài xã hội đi bà. Lùi lại một nhịp để đối thoại cùng Now chính là chiếc đèn lồng soi thấu nút thắt lúc này 🏮🌌",
  "🎴 <b>X. Wheel of Fortune (Bánh Xe Chuyển Hóa):</b> Chu kỳ bế tắc cũ đang khép lại rồi! Đổi một thói quen nhỏ hôm nay để kích hoạt thuật toán may mắn mới của vũ trụ nha 🎡✨",
  "🎴 <b>XI. Justice (Sự Công Bằng Nội Tâm):</b> Ngừng tự kết án bản thân vì lỗi lầm của người khác! Hãy trả lại trách nhiệm cho đúng người và giải phóng tâm trí cho chính bà ⚖️🕊️",
  "🎴 <b>XII. The Hanged Man (Đảo Ngược Góc Nhìn):</b> Thứ bà đang nghĩ là sự mất mát hay trì hoãn thực chất là chiếc phanh bảo vệ của vũ trụ. Nhìn ngược lại bà sẽ thấy một lối thoát cực sáng 🙃💡",
  "🎴 <b>XIII. Death (Tái Sinh Từ Tro Tàn):</b> Phải dũng cảm khép lại cánh cửa đã mục nát thì nắng ấm mới tràn vào phòng được. Đừng tiếc một kịch bản đã hết vai diễn nha 🦋🌅",
  "🎴 <b>XIV. Temperance (Cân Bằng Hoá Giải):</b> Đừng ép bản thân phải lành lặn ngay trong một đêm. Cứ kiên nhẫn dung hòa từng chút một giữa lý trí và vết thương lòng 🧪🌈",
  "🎴 <b>XV. The Devil (Tháo Xích Thao Túng):</b> Nhận diện ngay sợi dây 'Trauma Bonding' (Gắn kết đau thương) đang trói buộc bà! Bà hoàn toàn có chìa khóa để tự mở lồng bước ra ⛓️🔓",
  "🎴 <b>XVI. The Tower (Sự Thật Giải Phóng):</b> Những ảo tưởng sụp đổ tuy đau nhưng lại giúp bà khỏi sống trên một nền móng giả dối. Sau cơn địa chấn này là bầu trời trong vắt ⚡🏰",
  "🎴 <b>XVII. The Star (Ngôi Sao Chữa Lành):</b> Tín hiệu bình yên đang đổ xuống tâm hồn bà rồi! Hãy tin rằng sau tất cả những giông bão vừa qua, bà xứng đáng với những điều dịu dàng nhất 🌟🕊️",
  "🎴 <b>XVIII. The Moon (Soi Chiếu Vùng Tối):</b> Những nỗi sợ vô hình lúc nửa đêm chỉ là cái bóng phóng đại của não bộ khi mệt mỏi thôi. Đưa nó ra ánh sáng cùng Now là nó tự tan biến à 🌕🐺",
  "🎴 <b>XIX. The Sun (Nắng Ấm Rực Rỡ):</b> Sương mù tâm trí sắp tan sạch! Một giai đoạn tràn ngập sự thông suốt, tự tin và niềm vui thuần khiết đang chờ đón bà phía trước ☀️🌻",
  "🎴 <b>XX. Judgement (Tiếng Gọi Thức Tỉnh):</b> Tha thứ cho phiên bản từng khờ dại của chính mình trong quá khứ đi bà. Hồi đó bà đã làm tốt nhất trong khả năng của mình rồi 🎺💖",
  "🎴 <b>XXI. The World (Trọn Vẹn Hành Trình):</b> Một bài học tâm thức lớn đã hoàn tất! Bà bước ra khỏi câu chuyện này với một phiên bản trưởng thành, sâu sắc và đắt giá hơn gấp bội 🌍👑"
];

// Mảng tương thích với hàm đổi mùa tự động 15s (setSeasonalTheme) ở cuối file
let catPassiveDialogues = [
  "Meo~ Xem 1 lần là được làm bạn tâm sự 0đ trọn đời với sốp NowNow đó bà ơi! 💝",
  "Mew~ 0đ đặt cọc, trò chuyện tới khi lòng thực sự thông suốt mới dừng đồng hồ tính phí nè! ✨",
  "Meo~ Sốp đọc vị tâm lý bằng CBT & Carl Jung sâu lắm, không phán bừa hay hù dọa đâu 🧠",
  "Miaow~ Lò vi sóng 3 tháng còn quay lại được, bấm Hộp Thư xem tin nhắn thật đi bà! 📱",
  "Meo~ Đêm khuya trằn trọc thì chọn khung Cú Đêm (0h - 4h) để Now thức cùng bà nghen! 🌙",
  "Mew~ Có tâm sự riêng khó nói cứ gõ vào ô chữ mờ ở Mục 2 nha, Now đọc hết á! ✍️",
  "Miaow~ Đừng để vòng lặp lo âu làm bà nghẹt thở, gỡ từng nút một cùng Now nha! 🌷",
  "Meo~ Mũ lễ hội xinh xẻo chờ lắng nghe tâm sự của bà nè! 🎩🐾",
  "Mew~ 90% hormone hạnh phúc Serotonin nằm ở ruột đó, buồn quá thì đi ăn miếng bánh ngọt rồi về đây tâm sự nha! 🍰🐾",
  "Miaow~ Duyên phận vận hành y như thuật toán Tóp Tóp vậy, đổi hành vi là vũ trụ tự khắc trả kết quả mới liền! ✨",
  "Meo~ Đừng tự trách mình yếu đuối nữa, dám nhìn thẳng vào nỗi đau của mình đã là người dũng cảm nhất rồi! 🦁💖",
  "Mew~ Bấm vào tui đi bà! Tui có cả kho bí mật muốn thủ thỉ với riêng bà nè! 🐾💌"
];

// -------------------------------------------------------------------------
// B. ĐẠI TỪ ĐIỂN PHÂN TẦNG TÂM LÝ HỌC & TƯƠNG TÁC (200+ CÂU ĐỘC BẢN)
// -------------------------------------------------------------------------

// 1. TẦNG TÂM LÝ HỌC CBT & CARL JUNG (35 CÂU)
const CAT_POOL_CBT_JUNG = [
  "Đừng gồng kiểu 'tui ổn, sao cũng được' nữa bà ơiii. Cái vỏ bọc mạnh mẽ đó lừa được thiên hạ chứ sao qua mắt được mèo đen! 🐾🧠",
  "Cái tính overthinking của bà thực ra là bộ não đang bật khiên bảo vệ bà khỏi vết thương cũ thôi. Nhma gồng hoài kiệt sức lắm, để Now gỡ cùng bà nha 🕯️",
  "Bà hay sợ làm người khác buồn nên toàn tự nuốt ấm ức vào lòng đúng hơm? Hội chứng 'People Pleaser' đó, tập thương mình trước tiên nha! 🌱💖",
  "Không phải bà vô cảm đâu, mà vì tâm hồn bà nhạy cảm quá nên hệ thần kinh tự ngắt cầu dao cảm xúc để không bị quá tải đó 🧠⚡",
  "Đôi khi vũ trụ phanh gấp một mối quan hệ lại không phải vì bà xui, mà vì bình chứa 110V chưa tải nổi dòng điện 220V thôi nè 🔮",
  "Thứ làm bà mệt nhoài không phải là chuyện đã xảy ra, mà là việc bà cứ tua đi tua lại nó 1.000 lần trong đầu mỗi đêm á 🌙🌪️",
  "Carl Jung bảo rồi: Chừng nào bà chưa gọi tên được nỗi sợ trong vô thức ra ánh sáng, nó sẽ âm thầm lái cuộc đời bà và bà gọi đó là số phận! 🕯️🐾",
  "Bà đang phóng chiếu (Projection) sự tử tế của mình lên người ta rồi tự thất vọng đúng hơm? Hãy nhìn hành động thực tế của họ kìa 🪞",
  "Cảm giác tội lỗi khi từ chối người khác là dấu hiệu ranh giới cá nhân đang bị thủng. Tập nói 'KHÔNG' để bảo vệ bình yên của mình nha! 🛡️✨",
  "Có những nút thắt bà nghĩ là do duyên số trêu ngươi, thực ra là 'Đứa trẻ bên trong' (Inner Child) đang tìm lại một tổn thương cũ để cố sửa chữa thôi 🧩",
  "Đừng sợ cảm xúc tiêu cực. Nỗi buồn hay sự tức giận chỉ là người đưa thư báo cho bà biết giá trị nào của bà vừa bị xâm phạm đó 💌🦁",
  "Bà biết hiệu ứng 'Chi phí chìm' (Sunk Cost Fallacy) hơm? Đừng vì tiếc 1-2 năm thanh xuân đã lỡ đầu tư mà cược thêm cả tương lai vào một chỗ sai lầm! ⏳✂️",
  "Bộ não con người nghiện sự quen thuộc hơn là sự hạnh phúc. Nên đôi khi bà nhớ một người không phải vì yêu, mà vì não đang thiếu cơn sóng dopamine quen thuộc thôi 🌊🧠",
  "Khi bà khao khát được yêu thương nhưng lại cảnh giác cao độ (Hyper-vigilance), bà sẽ vừa đẩy người ta ra xa vừa mong người ta đừng bỏ đi 🥺🛡️",
  "Đừng lấy thước đo của những ngày mình đang cạn kiệt năng lượng để đánh giá toàn bộ giá trị cuộc đời mình nha bà ơi 🔋🌷",
  "Nhận thức có 3 tầng: Biết mình buồn -> Hiểu tại sao mình buồn -> Và dừng việc tự phán xét mình vì nỗi buồn đó. Bà đang ở tầng mấy rồi? 🪜✨",
  "Sự cầu toàn (Perfectionism) nhiều khi không phải là muốn tốt hơn, mà là nỗi sợ bị chỉ trích đang đội lốt sự chăm chỉ đó bà! 🎭🐾",
  "Nếu một kịch bản cứ lặp đi lặp lại với những gương mặt khác nhau, nghĩa là bài học tâm thức ở vòng đó bà vẫn chưa chịu tốt nghiệp đó 🔄🎓",
  "90% hormone Serotonin tạo cảm giác an yên được sản xuất ở đường ruột á! Nên hôm nào tâm trạng chạm đáy, nhớ ăn món gì ấm nóng trước khi suy nghĩ nha 🍲🐾",
  "Đừng cố dùng lý trí để đàn áp cảm xúc. Cảm xúc giống như quả bóng dưới nước vậy, bà càng ấn mạnh xuống thì lúc buông tay nó bật lên càng đau 🎈🌊",
  "Có những ngày chỉ cần bà thức dậy, đánh răng, ăn đúng bữa và không tự trách bản thân đã là một chiến thắng vĩ đại lắm rồi! 🏆💖",
  "Trực giác (Intuition) luôn nói thì thầm rất êm và rõ ràng, còn nỗi sợ (Anxiety) thì lúc nào cũng gào thét bắt bà phải cuống cuồng ngay lập tức 🧘‍♀️🔮",
  "Khi bà thay đổi cách diễn giải một sự kiện trong đầu (Cognitive Reframing), toàn bộ năng lượng và cục diện bên ngoài sẽ tự động xoay trục theo 🔄✨",
  "Bà không có nghĩa vụ phải làm nhân vật phụ hoàn hảo trong câu chuyện của bất kỳ ai. Hãy về làm nữ chính trong bộ phim của đời mình đi! 🎬👑",
  "Sự im lặng của vũ trụ trong giai đoạn này không phải là sự bỏ rơi, mà là khoảng trống cần thiết để bà dọn dẹp lại căn phòng nội tâm của mình 🧹🌌"
];

// 2. TẦNG GIẢI MÃ TÌNH CẢM, CRUSH, MẬP MỜ & NYC (35 CÂU)
const CAT_POOL_LOVE_DECODE = [
  "Tui bắt quả tang bà vừa định vào soi trang cá nhân của người ta nữa đúng hơm?! Dừng cái tay lại ngay, rước độc vào tim bây giờ! 🛑😿",
  "Người ta không trả lời tin nhắn chính là câu trả lời rõ ràng nhất rồi! Đừng tự bịa lý do 'chắc ảnh bận' để bào chữa giùm người làm mình buồn nữa 📱💔",
  "Đứng giữa bãi đất trống mà huýt sáo thì chẳng có con bướm nào bay tới đâu! Cứ chăm cho cái cây của mình nở hoa rực rỡ đi đã 🌺🦋",
  "Hợp nhau lúc đi ăn đi chơi thì dễ òm, hợp nhau ở cách giải quyết mâu thuẫn lúc cãi vã mới là thứ quyết định đi được đường dài đó bà! ⚖️🔥",
  "Khi nào bà ngừng coi chuyện có bồ là cái KPI phải hoàn thành, lúc đó thần thái của bà tự khắc tỏa sáng thu hút đúng tần số xịn à! ✨👑",
  "Người thật sự thương bà sẽ không bao giờ để bà phải đi hỏi bài Tarot xem 'họ có thương mình không' đâu. Sự chân thành luôn rất rõ ràng! 💡💖",
  "Cái bẫy nguy hiểm nhất trong mối quan hệ mập mờ (Situationship) là người ta cho bà 10% hy vọng ở hiện tại, còn 90% còn lại là bà tự vẽ ra trong đầu! 🎨🌫️",
  "Lúc người ta cần thì tìm tới dỗ ngọt, lúc bà cần thì biến mất tăm... Đó là hiệu ứng 'Bánh mì vụn' (Breadcrumbing) thao túng tâm lý đó, tỉnh táo lên nha bà! 🍞🚨",
  "Một người chọn chiến tranh lạnh (Silent Treatment) bỏ mặc bà tự dằn vặt suốt mấy ngày liền không phải là người điềm tĩnh, mà là thiếu năng lực đối thoại cảm xúc 🧊🛑",
  "Nếu ở cạnh một người mà bà lúc nào cũng phải đi nhón chân, lựa từng câu chữ vì sợ họ giận, thì đó là đi làm dâu cảm xúc chứ đâu phải yêu đương! 🥺🥀",
  "Người yêu cũ quay lại sau 3 tháng im lặng giống như cái lò vi sóng hâm lại đồ ăn cũ vậy. Muốn biết có ăn tiếp được không thì phải soi xem nhân bên trong đã đổi chưa! 📻🔍",
  "Đừng nhầm lẫn giữa 'Phản ứng hóa học mãnh liệt' (Chemistry) với 'Sự tương thích lâu dài' (Compatibility). Nhiều khi tim đập nhanh là do hệ thần kinh đang báo động đỏ đó! 💓⚠️",
  "Bà thương người ta vì con người thật của họ ở hiện tại, hay bà đang yêu cái 'tiềm năng trong tương lai' mà bà tự kỳ vọng họ sẽ thay đổi vì bà? 💭🪞",
  "Duyên ngẫu nhiên vận hành y hệt thuật toán Tóp Tóp vậy á! Ngày nào cũng đi đúng 1 cung đường cũ thì lấy đâu ra nhân tố mới nhảy vào đời bà? Đổi lộ trình đi nè! 🛵✨",
  "Đừng dùng cơ thể hay sự hy sinh vô điều kiện để đổi lấy một danh phận. Thứ gì phải hạ mình xuống để xin xỏ thì cầm trên tay cũng chẳng bao giờ bền 💎🛡️",
  "Kiểu gắn bó lo âu (Anxious) mà va phải kiểu gắn bó né tránh (Avoidant) là đúng bài 'Kẻ đuổi người chạy' làm khổ nhau tới sáng luôn á! Để Now chỉ cách phá vòng vây nha 🏃‍♀️🌀",
  "Yêu một người có tam quan vững vàng sướng lắm bà: Họ chấp nhận sự khác biệt và không bao giờ dìm bà xuống để chứng minh họ thượng đẳng 🌿🤝",
  "Nếu người ta thật sự muốn bước vào cuộc đời bà, họ sẽ tự khắc dẹp đường mà tới, chứ không bắt bà phải đứng chờ ở ngã tư trong mưa đâu ☔🚗",
  "Đừng đem trái tim đang rỉ máu đi tìm một người chỉ muốn tìm chỗ giải khuây cuối tuần. Bảo vệ viên ngọc của mình kỹ vào nha bà! 💎🐾",
  "Cắt đứt liên lạc (No Contact) không phải là chiêu trò để kéo người ta quay lại, mà là khoảng lặng bắt buộc để não bà cai nghiện cơn sóng cảm xúc độc hại đó ✂️🧘‍♀️"
];

// 3. TẦNG SỰ NGHIỆP, ĐỊNH HƯỚNG & ĐỜI SỐNG (25 CÂU)
const CAT_POOL_CAREER_LIFE = [
  "Mấy người thành công trong sách Outliers cũng đâu có tự dưng biết mình giỏi gì từ đầu đâu! Phải va đập đủ nhiều mới biết mình 'lì đòn' với thứ gì nhất á 💪🔥",
  "Nếu công việc hiện tại vắt kiệt cả sức khỏe thể chất lẫn tinh thần của bà mỗi sáng thức dậy, thì lương cao mấy cũng là đang ứng trước tiền viện phí thôi 🏥💼",
  "Đừng sợ cảm giác chênh vênh tuổi đôi mươi (Quarter-life Crisis). Phải có lúc sương mù che lối thì bà mới dừng lại để chỉnh đúng chiếc la bàn của đời mình 🧭🌫️",
  "Bí quyết phát hiện thế mạnh không phải là ngồi trong phòng kín suy nghĩ, mà là thử chạm vào việc mới -> thấy mình chịu được sự nhàm chán của nó lâu hơn người khác -> cày tiếp! 🚀✨",
  "Áp lực đồng trang lứa (Peer Pressure) xuất hiện khi bà lấy hậu trường ngổn ngang của mình đi so sánh với sân khấu đã chỉnh màu lung linh của người khác đó 📱🎭",
  "Sinh ra trong hoàn cảnh bình thường hay đang ở phòng trọ nhỏ chỉ là điểm xuất phát, chẳng có lý do gì cấm bà đối xử với bản thân như một nàng công chúa cả! 👑🌷",
  "Khi bà đang đứng trước ngã ba đường: Chọn con đường hơi đáng sợ vì nó mới mẻ sẽ giúp bà lớn lên, còn chọn con đường chỉ vì sợ hãi sẽ giữ bà dậm chân tại chỗ 🛤️⚡",
  "Tiền bạc cũng là một dạng năng lượng tâm thức. Khi bà còn mang tâm lý sợ thiếu thốn (Scarcity Mindset), bà sẽ vô thức đẩy các cơ hội lớn ra xa đó 💸🧲",
  "Đừng đợi tới khi 'hoàn toàn sẵn sàng' mới dám bắt đầu dự án mới hay chuyển việc. Sự tự tin chỉ sinh ra SAU khi bà đã xắn tay áo lên làm thôi! 🛠️🌟",
  "Nếu môi trường hiện tại toàn năng lượng độc hại chuyên nói xấu và dìm hàng nhau, hãy âm thầm nâng cấp kỹ năng rồi sải cánh bay đi thật đẹp nha bà! 🦅💼",
  "Trì hoãn (Procrastination) không phải do bà lười biếng đâu, mà là do não bộ đang sợ hãi áp lực phải làm cho thật hoàn hảo nên chọn cách trốn chạy đó 🧠⏳",
  "Đầu tư vào ngoại hình, kiến thức và sự bình yên trong tâm trí là khoản đầu tư duy nhất trên đời không bao giờ bị lỗ vốn hay phản bội bà! 📈💖"
];

// 4. TẦNG HOÀNG THƯỢNG MÈO ĐEN CHẢNH CHỌE & ĐÁNG YÊU (35 CÂU)
const CAT_POOL_CUTE_SASSY = [
  "Meo~ Gãi đúng chỗ ngứa dưới cằm tui rồi! Nhma xong việc nhớ dắt Now đi mua súp thưởng cá ngừ cho tui nghen! 🐾🐟",
  "Chạm tui hoài dạ sen! Tui là linh vật tâm lý học hệ Carl Jung chứ bộ thú nhồi bông hả... nhma vuốt nữa đi, êm quá 😻",
  "Rừ... rừ... Nghe tiếng mèo kêu tần số 432Hz chữa lành chưa bà? Bấm cái nữa tui bắn tim cho nè (｡･ω･｡)ﾉ♡",
  "Nựng tui thì miễn phí, mà tâm sự với sốp Now sau khi xem bài xong cũng miễn phí 0đ trọn đời luôn á! Đỉnh hơm? 💝🐾",
  "Á nha! Chọt trúng cái bụng mỡ của tui rồi! Tui không có mập, tui chỉ bị tràn năng lượng thấu cảm thôi nha! 😾✨",
  "Bà thấy đôi mắt vàng của tui hơm? Ban đêm phát sáng soi thấu mọi tâm sự giấu kín trong lòng bà luôn đó 👀🌙",
  "Meo~ Hôm nay ngoài kia có ai ăn hiếp hay làm bà buồn hơm? Chỉ mặt đi tui kêu Now rút bài bóc trần người đó liền! 🐾🔥",
  "Ngồi canh cái web này từ sáng tới khuya mỏi nhừ 4 cái chân măng cụt luôn á, bà thưởng cho tui 1 cái vuốt đầu đi 🌷",
  "Bí mật nha: Sốp Now nhìn lý trí sắc sảo vậy thôi chứ nói chuyện dịu dàng, ấm áp số 1 vũ trụ luôn á bà! 🥺💖",
  "Meo~ Nắm cổ tui kéo đi đâu thì kéo, chứ đừng bỏ rơi tui một mình ở góc màn hình nha, tui sợ cô đơn lắm á 🐾😿",
  "Chạm nhẹ thôi nha sen, rớt cái mũ lễ hội trên đầu tui bây giờ! Now mới đội cho tui hồi sáng đó 🎩✨",
  "Tui vừa bấm quẻ bằng đệm thịt chân mèo: Quẻ báo hôm nay bà sẽ trút bỏ được một tảng đá siêu to trong lòng! 🎉🐾",
  "Sen làm cái gì mà bấm tui miết dạ? Tính thử xem tui có biết nói tiếng người thật không hả? Biết đọc vị tâm lý luôn á nha! 😼🐾",
  "Ghé nhà Now là coi như bước chân vào trạm sạc tâm hồn rồi, bỏ hết gánh nặng xuống thảm đi tui giữ giùm cho 🛋️✨",
  "Người ta nuôi mèo tốn tiền mua cát mua hạt, còn Now nuôi tui chỉ tốn công nghe tui mách lẻo xem khách nào đang buồn thôi á 😹💌",
  "Ê bà, bộ lông đen tuyền của tui là 'Hố đen vũ trụ' chuyên hút sạch năng lượng tiêu cực và xui xẻo của bà đó nha! Chạm vô xả xui liền 🌌🐈‍⬛",
  "Bà cứ chạm vào tui thoải mái đi, tui được lập trình bằng tình yêu thương nên không bao giờ biết cắn hay quào khách đâu ( ˘ ³˘)♥",
  "Meo~ Cứ mỗi 3-4 lần bà nựng tui là tui sẽ lén rút tặng bà 1 lá bài Tarot Ẩn Chính miễn phí đó, thử bấm tiếp coi! 🎴🐾",
  "Tui để ý nãy giờ bà lướt web mà mặt hơi đăm chiêu nha! Giãn cơ mặt ra, cười mỉm một cái cho xinh gái coi nào 😊🌸",
  "Ai bảo mèo đen là xui? Mèo đen nhà NowNow là thần hộ mệnh mang vía sáng suốt, tỉnh táo và nhẹ lòng tới cho bà đó nha! 🍀🐾",
  "Nhìn tui nhỏ nhắn xinh xắn vầy thôi chứ trong bụng tui chứa hơn 240 câu thoại tâm lý học không câu nào đụng hàng câu nào luôn á! 🎓😼",
  "Sen ơi, nếu bà đang nằm lướt điện thoại thì cẩn thận coi chừng mỏi cổ nha, đổi tư thế nằm cho êm đi rồi đọc tiếp 🛌📱"
];

// 5. TẦNG DẪN ĐƯỜNG THÔNG MINH & BÍ KÍP ĐẶT LỊCH (25 CÂU)
const CAT_POOL_GUIDE_BOOKING = [
  "Bà ngại nói chuyện trực tiếp hả? Chọn 'Voice Note 2 chiều' ở Mục 1 nha, vừa nằm đắp chăn vừa gửi voice tâm sự cực kỳ riêng tư luôn 🎙️🛌",
  "Còn nếu muốn đối thoại mặt đối mặt gỡ rối trực tiếp và có video Record nghe lại thì chọn 'Gọi Google Meet' nha bà! 💻✨",
  "Ở nhà NowNow làm gì có chuyện bắt đặt cọc trước! Bà cứ trò chuyện tới khi nào lòng nhẹ tênh mới dừng đồng hồ tính phí nha ⏳💝",
  "Bấm vào cổng 'Feedback từ Khách Hàng' xem chiếc iPhone 14 Pro đi bà, 45 bức ảnh chụp tin nhắn thật 100% không che đậy luôn á 📱🔥",
  "Mấy bài viết trên Threads của Now toàn 50K đến 200K view thôi, bà mở cổng 'Tạp Chí Tâm Thức' đọc thử mà xem, thấm từng chữ! 🧵📖",
  "Bà chưa biết chọn bao nhiêu phút hả? Cứ kéo thử thanh trượt ở Mục 3 đi, kéo tới đâu tui phân tích xem giải quyết được gì tới đó liền! 🎚️🐾",
  "Nhớ chạm chọn mấy cái nút chủ đề ở Mục 2 nha (Tình cảm, Công việc, Vòng lặp...), lúc bấm Đặt lịch tui tự động Copy sẵn cho bà luôn! 📋✨",
  "Góc trên bên trái có nút 'Menuuu' 3 gạch kìa bà, bấm vào đó nhảy cái vèo tới bất kỳ mục nào trên trang luôn, tiện cực kỳ! 🧭",
  "Góc trên bên phải có lá cờ Việt Nam 🇻🇳 và Vương Quốc Anh 🇬🇧 kìa, bấm phát là cả trang web lẫn tui đều bắn Tiếng Anh mượt như gió luôn! 🌍",
  "Xem bài xong Now gửi tặng bà trọn bộ ảnh chụp trải bài kèm file ghi âm riêng tư, vài tháng sau mở nghe lại vẫn thấy thấm! 💌🎧",
  "Đừng sợ câu chuyện của mình dài dòng hay rối rắm nha! Now đã lắng nghe hơn 7.500+ giờ đối thoại 1:1 rồi, cỡ nào Now cũng gỡ cùng bà được hết! 🤝💖",
  "Ở NowNow là đối thoại 1:1 người thật việc thật bằng trực giác thấu cảm nha, nói KHÔNG với văn mẫu trí tuệ nhân tạo phán sáo rỗng! 🚫🤖",
  "Bà không cần phải cung cấp tên thật, ngày tháng năm sinh hay ảnh chụp khuôn mặt gì hết trơn á! Bảo mật danh tính tuyệt đối 100% 🔒✨",
  "Trong cửa sổ Feedback có tận 2 tab lận nha: Tab 1 là 'Feedback từ ảnh' trên iPhone, còn Tab 2 là 'Feedback trên web' kéo trực tiếp từ Google Sheets về đó! ⭐📊",
  "Nhiều bà sợ chưa chuẩn bị sẵn câu hỏi thì không xem được. Yên tâm nha, bà chỉ cần kể sơ bối cảnh, Now sẽ tự dẫn dắt và khơi mở từng nút thắt cùng bà! 🕯️🌷",
  "Khi bà bấm nút 'Nhắn Đặt Lịch Qua Messenger' hoặc 'Instagram', hệ thống tự chép sẵn nội dung rồi mở thẳng ứng dụng cho bà chỉ việc Dán (Paste) thôi! ⚡📲",
  "Dải chữ đang chạy ngang trong thẻ Feedback là nhật ký hồi âm thật của các bạn vừa xem bài xong gửi về từ Google Sheets đó bà, rê chuột vào là nó dừng lại cho đọc nha! 🕊️💌"
];

// 6. TẦNG NHỊP SINH HỌC THEO GIỜ TRONG NGÀY (35 CÂU CHIA 7 CA)
const CAT_HOURLY_DIAGNOSTICS = {
  dawn: [
    "Bình minh rồi nè bà ơi! Thức sớm hít một hơi thật sâu, ngày mới năng lượng mới, chuyện cũ hôm qua bỏ lại sau lưng nha ☀️🌱",
    "Chào buổi sáng người đẹp! Nhớ uống một ly nước ấm đánh thức cơ thể rồi hẵng bắt đầu ngày mới nghen ☕🐾",
    "Dậy sớm vầy là chuẩn bị đi học/đi làm hay là trằn trọc cả đêm chưa ngủ được dạ bà? Thương cái thân mình một xíu nha 🥺🌅",
    "Nắng sớm mang tần số chữa lành mạnh lắm á, mở cửa sổ đón chút gió trời cho tâm trí thông thoáng nha bà 🌤️🍃"
  ],
  morning: [
    "Đang ngồi công ty hay trường học mà lòng cứ trôi lửng lơ đúng hơm? Hít thở đều, tập trung xử lý từng việc một nha 💻🌤️",
    "Buổi sáng mà deadline réo quá thì nhớ giải lao 5 phút ngắm tui nè, đừng để cortisol căng thẳng tăng cao nha sen 🐱✨",
    "Giữa giờ sáng rồi, thẳng cái lưng lên, thả lỏng hai bờ vai đang gồng cứng ra nào bà ơi! 🧘‍♀️💛",
    "Nếu sáng nay tự dưng thấy lòng nặng trĩu vì một tin nhắn chưa hồi âm, cứ cất điện thoại đi làm việc của mình trước đã nha 📵💪"
  ],
  noon: [
    "Tới giờ cơm trưa rồi bà ơii! Dù buồn tình hay lo việc thì cũng phải ăn no cái bụng trước đã, bụng đói não dễ tiêu cực lắm á 🍱🥢",
    "Chợp mắt nghỉ trưa 15-20 phút đi bà, sạc lại cục pin sinh học một xíu chiều nay mới tỉnh táo được nè 🔋💤",
    "Trưa nay bà ăn món gì ngon hơm? Đừng có uống mỗi ly trà sữa trừ cơm đó nha, mèo đen nhìn thấu hết á! 🧋😾",
    "Giờ nghỉ trưa yên tĩnh vầy mà lướt đọc Tạp Chí Tâm Thức của Now là hợp cảnh số 1 luôn á bà 🧵✨"
  ],
  afternoon: [
    "Tầm 2-4h chiều đường huyết dễ tụt nè, 90% serotonin nằm ở ruột á, thèm ngọt thì ăn miếng bánh rồi cày tiếp nha 🍰🐾",
    "Sắp hết giờ làm/giờ học rồi, cố lên xíu nữa thôi! Tối nay về trút bỏ hết áo giáp để tâm sự cùng Now nha 🌇✨",
    "Buổi chiều nắng bắt đầu dịu lại rồi, nếu trong lòng có nút thắt nào cứ âm ỉ từ sáng tới giờ thì đặt lịch tối nay gỡ luôn cho nhẹ nợ nha ⏳💌",
    "Uống thêm ngụm nước lọc đi bà ơi, ngồi nhìn màn hình suốt từ trưa tới giờ khô hết cả mắt rồi kìa 💧👀"
  ],
  evening: [
    "Tan ca về tới nhà rồi thì cởi bỏ hết những gồng gánh ngoài đường đi nha, ở đây bà được quyền yếu đuối và nói thật lòng mình 🛋️💖",
    "Bữa tối ấm cúng chưa bà? Nếu lòng còn vướng bận chuyện tình cảm thì kéo xuống chọn số phút gửi tin nhắn cho Now nghen 🍲✨",
    "Buổi tối là khoảng thời gian của riêng bà đó, đừng mang chuyện bực mình ở chỗ làm hay người không xứng đáng lên giường ngủ cùng nha 🛁🌙",
    "Tầm tối vầy mà bật Voice Note 2 chiều vừa nằm lăn lóc trên nệm vừa thủ thỉ với Now là bao nhiêu mệt mỏi tan biến sạch sành sanh 🎙️🕯️"
  ],
  latenight: [
    "Đêm xuống là lúc các chuyên gia overthinking bắt đầu hoạt động hết công suất nè! Tắt bớt đèn, cuộn chăn ấm đi tui canh chừng cho 🌙🕯️",
    "Mười một mười hai giờ đêm mà vẫn lướt điện thoại thở dài... Đừng chịu đựng một mình, nhắn Now một tiếng cho nhẹ lòng nha bà 📱🥺",
    "Ban ngày cười nói tỉnh bơ với cả thế giới, tới lúc tắt đèn nằm xuống nước mắt mới tự dưng trào ra đúng hơm? Lại đây tui ôm một cái nè 🫂🖤",
    "Khuya rồi đó nha, não bộ sau 22h đêm rất hay phóng đại nỗi cô đơn lên gấp 3 lần. Đừng nhắn tin bốc đồng cho người cũ giờ này nghen! 🛑🌙"
  ],
  witching: [
    "Lại mất ngủ nữa gòi! 1-3h sáng trằn trọc vì người ta không nhắn tin đúng hơm? Chọn khung '🌙 Cú Đêm (0h–4h)' Now thức canh cùng bà nè 🌙🦉",
    "Đêm khuya thanh vắng là lúc vùng tối tiềm thức (Shadow) cựa mình mạnh nhất. Đừng sợ, có tui và Now ở đây gỡ cùng bà mà 🕯️🖤",
    "Giờ này cả thành phố ngủ say hết rồi, chỉ còn những tâm hồn nhiều tâm sự nhất mới thức thôi... Tự vỗ về lồng ngực mình đi bà 🥺🫂",
    "3h sáng mà mắt vẫn mở thao láo suy nghĩ chuyện tương lai... Đặt lịch Cú Đêm hoặc giữ lịch sáng mai để trút gánh nặng ra khỏi đầu rồi ngủ nha 🌌💤"
  ]
};

// 7. PHẢN XẠ KHI BẤM LIÊN HOÀN (12 CẤP ĐỘ) & KÉO THẢ / QUAY LẠI TAB
const CAT_SPAM_CLICK_REACTIONS = [
  "U là trời! Bấm gì mà liên thanh như gõ nhịp trống hội dạ bà! Tui chóng mặt muốn rớt hai con mắt vàng ra ngoài luôn rồi 😵‍💫🐾",
  "Ê nha ê nha! Chọt hoài tui xòe móng vuốt mèo đen quào rách màn hình bây giờ đó nha sen! 😾⚡",
  "Biết bà cưng tui rồi nhma bấm vừa vừa thôi, để dành ngón tay kéo xuống dưới chọn số phút đặt lịch xem bài ikkk! 😹💖",
  "Á á nhột quá! Chọt trúng cọng râu thần giao cách cảm của tui rồi, nhiễu sóng tâm linh bây giờ! 📡🐱",
  "Tui báo công an phường bây giờ nha! Tội danh: Hành hạ linh vật tâm lý học bằng cách nựng quá liều quy định! 🚨😹",
  "Bấm nhanh cỡ này chắc ngoài đời lúc nhắn tin cãi nhau với bồ gõ phím tốc độ bàn thờ luôn đúng hơm?! ⌨️🔥",
  "Thôi mà thôi mà~ Tui đầu hàng vô điều kiện! Tặng bà 100 điểm đáng yêu, giờ tha cho cái đầu tròn của tui đi 🏳️😻",
  "Chọt thêm cái nữa là tui đòi thu phí 1 bịch hạt Royal Canin kèm 3 thanh súp thưởng Ciao đó nha, không nói nhiều! 🐟💰"
];

const CAT_RETURN_TAB_REACTIONS = [
  "Hí bà! Đi lướt Facebook/TikTok ngắm thiên hạ xong quay về đây với tui rồi hả? Bắt quả tang tại trận nha! 👀📱",
  "Bà vừa đi đâu về đó? Tui ngồi canh cái màn hình này chờ bà sốt cả ruột, tưởng bà quên mất lối về nhà Now luôn gòi chứ 🐾😿",
  "Vừa qua tab Messenger ngó xem người ta có sáng đèn xanh không rồi mới quay lại đây đúng hơm? Khai thật đi! 🔍😼",
  "Đi một vòng ngoài kia ồn ào mệt mỏi rồi thì quay về góc nhỏ này ngồi xuống uống miếng nước, gỡ rối cùng Now nha 🍵✨",
  "Ấy chà, người đẹp đã quay trở lại! Tui vẫn giữ nguyên vị trí và câu chuyện đang chờ bà ở ngay dưới kìa 🕯️💖"
];

const CAT_DRAG_LAND_REACTIONS = [
  "Hạ cánh an toàn! Đứng góc này phong thủy sáng sủa để canh nhà cho Now chuẩn bài luôn 🐾✨",
  "Phù~ Bay một vòng muốn rớt cái mũ lễ hội luôn á sen! Góc này mát mẻ nè, duyệt! 😻🎩",
  "Đặt tui ngồi đây rồi thì nhớ kéo xuống chọn số phút đặt lịch với Now nha bà! 🐾💖",
  "Chỗ này view đẹp nè, nhìn rõ từng thao tác bà chọn chủ đề luôn. Cứ tự nhiên khám phá nha! 👀🌟",
  "Cảm ơn sen đã bế tui sang chỗ mới nha, đứng mãi một góc hồi nãy tê hết cả 4 cái chân măng cụt 🐾🛋️",
  "Rồi xong, đóng đô tại tọa độ mới! Bà cần tui tư vấn mục nào cứ chạm nhẹ vào đầu tui nghen 🧭🐱"
];

// 8. KHO THOẠI TIẾNG ANH ĐA TẦNG (28 CÂU BẢN XỨ)
const CAT_POOL_EN_CLICK = [
  "Meow~ Right under the chin! That feels so soothing! Don't forget to treat Now to some tuna later! 🐾🐟",
  "Hey bestie! Stop acting like 'I am totally fine'. You can fool the world, but not this black cat! 🧠✨",
  "Caught you red-handed trying to stalk their social profile again! Step away from the screen, protect your heart! 🛑😿",
  "Silence IS an answer. Stop over-rationalizing excuses for someone who continuously hurts your peace... 🕯️",
  "Overthinking is just your brain's defense mechanism shielding you from past wounds. Let Now help you unpack it! 🧠🛡️",
  "When you stop treating a relationship like a life KPI, your authentic frequency naturally attracts the right soul ✨🌺",
  "Zero upfront deposit here! We talk until your heart feels genuinely light before stopping the clock ⏳💖",
  "One session unlocks free lifelong venting ($0 forever). A friend in your corner through every midnight storm 🤝🌙",
  "Choose 'Two-Way Voice Notes' in Step 1 if you are an introvert—cozy up under your blanket and talk freely 🎙️🛌",
  "Fun neuro fact: 90% of serotonin lives in your gut! When feeling low, grab a warm treat and breathe deeply 🍰🐾",
  "Carl Jung said it best: Until you make the unconscious conscious, it will direct your life and you will call it fate 🔮🕯️",
  "Don't let the Sunk Cost Fallacy keep you trapped in a draining situation just because you invested years into it ⏳✂️",
  "The biggest trap in a situationship is getting 10% real effort while your imagination paints the other 90% 🎨🌫️",
  "Someone who truly cherishes you will never leave you anxiously wondering where you stand in their life 💡💖",
  "Check out the Client Feedback Hub! 45 unfiltered iPhone chat captures and real emotional shift journals 📱⭐",
  "Prefer face-to-face clarity? Pick 'Live Call (Google Meet)' in Step 1—complete with a private recording to rewatch! 💻🎧",
  "No real names, birth dates, or face photos required! 100% human empathy and cognitive psychology—zero AI scripts 🚫🤖",
  "Your nervous system isn't broken; it's just exhausted from carrying unspoken boundaries for too long 🛡️🌱"
];


const THREADS_POST_COMMENTARY = {
  0: [
    "Đọc bài này thấm ghê hơm bà? Người có tam quan xịn là không bao giờ phán xét để tỏ vẻ thượng đẳng đâu 🌿✨",
    "Gật gù hoài dạ! Ở cạnh một người biết tôn trọng sự khác biệt của bà mới là nơi an toàn nhất nè 🛋️💖"
  ],
  1: [
    "Á à! Đoạn 'một người chiến tranh lạnh, một người gào thét' trúng tim đen bà đúng hơm? Đau nhói luôn á 💔🧊",
    "Lúc vui thì dễ hợp lắm, lúc đụng chuyện mà dở trò im lặng bỏ mặc mới là thuốc độc giết chết tình cảm đó bà! 🛑⚡"
  ],
  2: [
    "Nghe mèo dặn nè: Đừng đứng giữa bãi đất trống huýt sáo nữa! Cứ tưới cho cái cây của mình nở hoa rực rỡ đi 🌺🦋",
    "Khi bà bận yêu và nâng cấp bản thân, tự khắc người cùng tần số cao sẽ bị hút tới à, khỏi cần đi săn lùng! 👑💅"
  ],
  3: [
    "Thấy fact khoa học chấn động hơm? Nhiều khi không phải bà thèm trà sữa bánh ngọt đâu, vi khuẩn đường ruột xúi đó! 🍰😹",
    "Buồn tình thì đi ăn bát cháo nóng hoặc món gì ấm ruột nha, nạp serotonin cứu hệ thần kinh liền nè! 🍲🧠"
  ],
  4: [
    "Duyên phận y chang thuật toán For You luôn! Cứ đi hoài một con đường cũ thì lấy đâu ra nhân tố mới nhảy vào? 🛵✨",
    "Mai thử rẽ vào một quán cafe lạ hoặc đổi lộ trình đi làm đi bà, nạp 'từ khóa mới' cho vũ trụ phân phối duyên nha! ☕🧭"
  ],
  5: [
    "Câu này đắt giá nhất Tạp chí nè: Vũ trụ phanh gấp lại là để bảo vệ bà khỏi bị dòng điện 220V làm nổ tung đó ⚡🛡️",
    "Thứ chưa thành lúc này là để bà có thời gian nâng cấp bình chứa của mình lên. Đừng vội trách số phận nghen 🕯️🌟"
  ],
  6: [
    "Vừa thèm yêu đương mà vừa cảnh giác dựng gai nhọn bảo vệ... Tui bắt bài hết trơn nha! Đừng gồng nữa nè 🥺🦔",
    "Bà không có ế đâu, chẳng qua bộ não đang đặt chuẩn an toàn tối đa để bà khỏi bị tổn thương lần nữa thôi 🛡️💖"
  ],
  7: [
    "Muốn biết mình giỏi gì thì xem mình 'lì đòn' và chịu được sự nhàm chán của thứ gì lâu nhất. Quá thực tế luôn! 🔨🔥",
    "Đừng ngồi một chỗ tưởng tượng nữa bà ơiii, cứ va đập thực tế đủ nhiều là ngọc tự khắc sáng à! 💎🐾"
  ],
  8: [
    "Chuẩn không cần chỉnh! Ở trọ hay nhà nghèo chỉ là vạch xuất phát, bà hoàn toàn có quyền cưng chiều bản thân như công chúa! 👑🌷",
    "Phông bạt mới là vấn đề nhân cách, còn sống tự trọng và tử tế với chính mình thì nghèo mấy cũng sang trọng! ✨💎"
  ],
  9: [
    "Thời điểm chín muồi là khi tâm lý đã sẵn sàng và bà chịu bước ra ngoài phát tín hiệu kết nối đó nha 📡🌸",
    "Ru rú trong phòng trùm chăn lướt điện thoại hoài thì thần Cupid cũng chịu thua không bắn tên trúng được đâu! 🏹😹"
  ],
  10: [
    "Bà thấy mình trôi lửng lơ là do não đang bật chế độ bảo vệ chống sập nguồn đó. Đừng tự dằn vặt bản thân nữa nha 🥺🔋",
    "Tâm hồn nhạy cảm là một món quà chứ không phải gánh nặng. Cho phép mình được nghỉ ngơi một xíu đi nè 🕊️💖"
  ],
  11: [
    "Ui cha! Cái loop phân tích hành vi rồi over-thinking tới buồn nôn... Bệnh chung của mấy bà thông minh đây nè! 😵‍💫🌀",
    "Dừng mổ xẻ lại bà ơiii! Bước ra khỏi cái vòng lặp đó bằng cách hít sâu 3 nhịp rồi nhắn Now gỡ cùng nha 🧘‍♀️✨"
  ]
};

// =========================================================================
// 2. KHO CHUYỆN PHIẾM HÀI HƯỚC & EASTER EGGS HẬU TRƯỜNG NOWNOW
// =========================================================================
const CAT_GOSSIP_STORIES = [
  "Kể bà nghe chuyện này cười xỉu: Bữa trước có bà khách vừa khóc vừa bốc bài, xong nghe Now đọc trúng tim đen quá tự dưng cười sặc nước ngọt luôn 😹🥤",
  "Bí mật hậu trường nè: Hồi sáng tui lén cắn góc bộ bài Tarot của Now bị Now phạt úp mặt vào tường 15 phút đó, quê xệ luôn á 😿📦",
  "Ê bà biết hơm, Now nhìn trên mạng nói chuyện tâm lý điềm tĩnh sắc bén vậy thôi chứ ngoài đời nuôi tui toàn nói giọng em bé cưng nựng sến rện à 😹🍼",
  "Hôm qua có bà khách xem bài xong nhẹ nhõm tới mức nửa đêm gửi tặng tui hẳn 2 hộp súp thưởng cá hồi, ăn no nứt cả bụng mỡ! 🐟✨",
  "Tui nghe đồn ai chạm vào đệm thịt chân mèo của tui liên tiếp 7 lần trong ngày hôm nay là tuần này crush tự động rep story đó nha! 🐾🔮",
  "Nhiều bà hỏi tui mèo đen có biết coi bói không? Tui không biết bói, tui chỉ biết con người các bà hay tự làm khổ mình vì mấy chuyện cỏn con thôi à 😼📜",
  "Chuyện tâm linh có thật nè: Cứ hễ khách nào book khung Cú Đêm (0h - 4h) mà khóc sướt mướt là y như rằng sáng hôm sau nhắn tin khoe trút được tảng đá trong lòng liền! 🌙✨",
  "Tui mới hack được nhật ký của Now: Now bảo khách nhà Now toàn mấy người ngoài đời nhìn mạnh mẽ, giỏi giang nhma bên trong thì thiếu thốn sự vỗ về kinh khủng 🥺🫂",
  "Bà có tin vào trực giác hơm? Hồi nãy lúc bà vừa bấm vào trang web là chuông cảm ứng giác quan của tui reo lên báo: 'Có một tâm hồn xinh đẹp đang cần gỡ rối ghé thăm' liền á! 🔔🌸",
  "Hôm nọ có ông kia vào hỏi bài xem người yêu cũ có quay lại không, bài ra bảo 'Lo tập trung kiếm tiền đi', ổng nghe lời giờ lên chức quản lý luôn rồi đó, đỉnh hơm! 💼🚀"
];


window.NOWNOW_CAT_V3_DATA = (function() {
  const POOL_ROYAL_COMEDY = [
    "Meo~ Gãi đúng chỗ ngứa dưới cằm trẫm rồi! Lát xem bài xong nhớ nhắc Now trích hoa hồng mua cho trẫm 2 thanh súp thưởng Ciao nha sen! 🐾🐟",
    "Trẫm là Chuyên gia Tâm lý học hệ Carl Jung 4 chân chứ bộ thú nhồi bông hả mà chọt hoài... nhma nựng tiếp đi, cũng êm tay á 😻✨",
    "Bà biết lương tháng của trẫm ở tiệm NowNow là gì hơm? Là 3 bữa hạt khô với quyền được nằm đè lên bộ bài Tarot mỗi khi Now đang livestream đó! 😹🎴",
    "Tui vừa bấm quẻ bằng đệm thịt chân mèo hồng hào: Quẻ báo hôm nay bà sẽ trút bỏ được một tảng đá siêu to trong lòng (và tui sắp được ăn pate)! 🎉🐾",
    "Á nha! Chọt trúng cái bụng mỡ của tui rồi! Tui không có mập, tui chỉ đang tích trữ năng lượng thấu cảm dự phòng cho mùa đông thôi nha! 😾❄️",
    "Bộ lông đen tuyền của tui là 'Hố đen vũ trụ' chuyên hút sạch năng lượng xui xẻo và mấy người toxic ra khỏi đời bà đó! Chạm vô xả xui liền 🌌🐈‍⬛",
    "Ngồi canh cái web này từ sáng tới khuya mỏi nhừ 4 cái chân măng cụt luôn á, bà không thương tui bằng cách kéo xuống đặt lịch với Now là tui dỗi thiệt á! 😿🛋️",
    "Bà thấy đôi mắt vàng rực của tui hơm? Ban đêm phát sáng như đèn pha ô tô, soi thấu mọi tâm sự giấu kín trong lòng bà luôn đó 👀🔦",
    "Người ta nuôi mèo tốn tiền mua cát mua đồ chơi, còn Now nuôi tui chỉ tốn công nghe tui mách lẻo xem khách nào đang lén khóc một mình thôi á 😹💌",
    "Chạm nhẹ thôi nha sen, rớt cái mũ lễ hội trên đầu tui bây giờ! Sáng nay tui phải năn nỉ gãy lưỡi Now mới chịu đội cho tui đó 🎩✨",
    "Hồi nãy có con bướm bay ngang màn hình, tui định vồ mà sực nhớ mình đang trong ca trực tư vấn tâm lý nên phải giữ hình tượng thanh lịch nè 🦋😼",
    "Ai đồn mèo đen mang lại xui xẻo là chưa gặp Mèo Đen nhà NowNow rồi! Tui là thần hộ mệnh mang vía sáng suốt, tỉnh táo và nhẹ lòng tới cho bà đó nha 🍀🐾",
    "Tui để ý nãy giờ bà lướt web mà hai đầu lông mày nhíu lại như sắp đánh nhau với deadline vậy! Giãn cơ mặt ra, cười mỉm một cái cho xinh gái coi nào 😊🌸",
    "Sen ơi, nếu bà đang nằm nghiêng lướt điện thoại thì coi chừng lệch cột sống cổ nha, đổi tư thế nằm cho êm đi rồi tụi mình tâm sự tiếp 🛌📱",
    "Trẫm vừa ngáp một cái rõ to, không phải vì chán bà đâu nha, mà vì tần số bình yên ở góc nhỏ này làm người ta buồn ngủ dễ chịu quá chừng á (￣o￣) zzZ",
    "Ghé nhà Now là coi như bước chân vào trạm sạc tâm hồn 5 sao rồi, bỏ hết gánh nặng xuống thảm đi tui lấy móng vuốt cào nát nỗi buồn giùm cho 🛋️⚡",
    "Hôm qua tui lén nhảy lên bàn gõ bậy mấy chữ lên khung chat của Now, ai dè khách khen 'Trời ơi sao reader hiểu lòng em quá vậy' — tui tự hào tới sáng luôn á! ⌨️😹",
    "Trẫm tuyên bố miễn thuế 'nựng đầu' trọn đời cho tất cả các tâm hồn xinh đẹp ghé thăm NowNow Tarot hôm nay! Chạm thoải mái đê~ 👑💖",
    "Mỗi lần bà thở dài một cái là râu mép của tui lại rung lên bần bật báo động đỏ. Có chuyện gì ấm ức khai mau để Now xử lý! 📡🐱",
    "Lâu lâu cho phép bản thân vô tri một xíu như con mèo nằm phơi nắng đi bà ơi, cứ bắt bộ não chạy 200% công suất hoài sao chịu nổi! ☀️🐾"
  ];

  const POOL_LOVE_ROAST = [
    "Tui bắt quả tang bà vừa định thoát ra vào soi trang cá nhân của người ta nữa đúng hơm?! Dừng cái tay lại ngay, rước độc vào tim bây giờ! 🛑😿",
    "Người ta không trả lời tin nhắn chính là câu trả lời rõ ràng nhất rồi! Đừng tự mở xưởng sản xuất lý do 'chắc ảnh bận họp' để bào chữa giùm người làm mình buồn nữa 📱💔",
    "Đứng giữa bãi đất trống mà huýt sáo thì chẳng có con bướm nào bay tới đâu! Cứ tưới cho cái cây của mình nở hoa rực rỡ đi tự khắc ong bướm xịn tìm tới 🌺🦋",
    "Hợp nhau lúc đi ăn đi chơi thì dễ òm, hợp nhau ở cách giải quyết mâu thuẫn lúc cãi vã mới là thứ quyết định đi được đường dài đó bà! ⚖️🔥",
    "Khi nào bà ngừng coi chuyện có bồ là cái KPI phải hoàn thành, lúc đó thần thái của bà tự khắc tỏa sáng thu hút đúng tần số xịn à! ✨👑",
    "Người thật sự thương bà sẽ không bao giờ để bà phải đi hỏi bài Tarot xem 'họ có thương mình không' đâu. Sự chân thành luôn rõ ràng như ban ngày! 💡💖",
    "Cái bẫy nguy hiểm nhất trong mối quan hệ mập mờ (Situationship) là người ta cho bà 10% hy vọng ở hiện tại, còn 90% còn lại là bà tự vẽ kịch bản trong đầu! 🎨🌫️",
    "Lúc người ta cô đơn thì tìm tới dỗ ngọt như rót mật, lúc bà cần thì biến mất tăm... Đó là hiệu ứng 'Bánh mì vụn' (Breadcrumbing) thao túng tâm lý đó, tỉnh táo lên nha! 🍞🚨",
    "Một người chọn chiến tranh lạnh (Silent Treatment) bỏ mặc bà tự dằn vặt suốt mấy ngày liền không phải là người điềm tĩnh, mà là thiếu năng lực đối thoại cảm xúc 🧊🛑",
    "Nếu ở cạnh một người mà bà lúc nào cũng phải đi nhón chân, lựa từng câu chữ vì sợ họ phật ý, thì đó là đi làm dâu cảm xúc chứ đâu phải yêu đương! 🥺🥀",
    "Người yêu cũ quay lại sau 3 tháng im lặng giống hệt cái lò vi sóng hâm lại đồ ăn cũ vậy. Muốn biết có ăn tiếp được không thì phải soi xem nhân bên trong đã đổi chưa! 📻🔍",
    "Đừng nhầm lẫn giữa 'Phản ứng hóa học mãnh liệt' (Chemistry) với 'Sự tương thích lâu dài' (Compatibility). Nhiều khi tim đập thình thịch là do hệ thần kinh đang báo động đỏ đó! 💓⚠️",
    "Bà đang thương con người thật của họ ở hiện tại, hay bà đang yêu cái 'tiềm năng trong tương lai' mà bà tự kỳ vọng họ sẽ thay đổi vì bà? Trả lời thật lòng coi! 💭🪞",
    "Duyên ngẫu nhiên vận hành y hệt thuật toán Tóp Tóp vậy á! Ngày nào cũng đi đúng 1 cung đường cũ thì lấy đâu ra nhân tố mới nhảy vào đời bà? Đổi lộ trình đi nè! 🛵✨",
    "Thấy người ta đăng story buồn vu vơ cái bà lại tưởng viết cho mình đúng hơm? Tỉnh lại đi sen ơi, có khi người ta chỉ đang buồn vì thua kèo bóng đá thôi á! ⚽😹",
    "Đừng tự biến mình thành 'Trung tâm phục hồi chức năng tâm lý miễn phí' cho một người chưa trưởng thành rồi gọi đó là tình yêu cao thượng nha bà! 🏥🚫"
  ];

  const POOL_CBT_JUNG_WITTY = [
    "Đừng gồng kiểu 'tui ổn, sao cũng được' nữa bà ơiii. Cái vỏ bọc mạnh mẽ đó lừa được thiên hạ chứ sao qua mắt được đôi mắt vàng của mèo đen! 🐾🧠",
    "Cái tính overthinking của bà thực ra là bộ não đang bật khiên bảo vệ bà khỏi vết thương cũ thôi. Nhma gồng hoài kiệt sức lắm, để Now gỡ cùng bà nha 🕯️",
    "Bà hay sợ làm người khác buồn nên toàn tự nuốt ấm ức vào lòng đúng hơm? Hội chứng 'People Pleaser' đó, tập thương mình trước tiên nha! 🌱💖",
    "Không phải bà vô cảm đâu, mà vì tâm hồn bà nhạy cảm quá nên hệ thần kinh tự ngắt cầu dao cảm xúc để không bị quá tải đó 🧠⚡",
    "Đôi khi vũ trụ phanh gấp một mối quan hệ lại không phải vì bà xui, mà vì bình chứa 110V chưa tải nổi dòng điện 220V thôi nè 🔮",
    "Thứ làm bà mệt nhoài không phải là chuyện đã xảy ra, mà là việc bà cứ tua đi tua lại nó 1.000 lần trong đầu mỗi đêm như đài phát thanh hỏng nút tắt á 🌙🌪️",
    "Carl Jung bảo rồi: Chừng nào bà chưa gọi tên được nỗi sợ trong vô thức ra ánh sáng, nó sẽ âm thầm lái cuộc đời bà và bà gọi đó là số phận! 🕯️🐾",
    "Bà biết hiệu ứng 'Chi phí chìm' (Sunk Cost Fallacy) hơm? Đừng vì tiếc 1-2 năm thanh xuân đã lỡ đầu tư mà cược thêm cả tương lai vào một chỗ sai lầm! ⏳✂️",
    "Bộ não con người nghiện sự quen thuộc hơn là sự hạnh phúc. Nên đôi khi bà nhớ một người không phải vì yêu, mà vì não đang thiếu cơn sóng dopamine quen thuộc thôi 🌊🧠",
    "90% hormone Serotonin tạo cảm giác an yên được sản xuất ở đường ruột á! Nên hôm nào tâm trạng chạm đáy, nhớ ăn món gì ấm nóng trước khi suy nghĩ nha 🍲🐾",
    "Trực giác (Intuition) luôn nói thì thầm rất êm và rõ ràng, còn nỗi sợ (Anxiety) thì lúc nào cũng gào thét bắt bà phải cuống cuồng ngay lập tức 🧘‍♀️🔮",
    "Bà không có nghĩa vụ phải làm nhân vật phụ hoàn hảo trong câu chuyện của bất kỳ ai. Hãy về làm nữ chính trong bộ phim của đời mình đi! 🎬👑"
  ];

  const POOL_GOSSIP_AND_LIFE = [
    "Kể bà nghe chuyện này cười xỉu: Bữa trước có bà khách vừa khóc vừa bốc bài, xong nghe Now đọc trúng tim đen quá tự dưng cười sặc nước ngọt luôn 😹🥤",
    "Bí mật hậu trường nè: Hồi sáng tui lén cắn góc bộ bài Tarot của Now bị Now phạt úp mặt vào tường 15 phút đó, quê xệ luôn á 😿📦",
    "Ê bà biết hơm, Now nhìn trên mạng nói chuyện tâm lý điềm tĩnh sắc bén vậy thôi chứ ngoài đời nuôi tui toàn nói giọng em bé cưng nựng sến rện à 😹🍼",
    "Hôm qua có bà khách xem bài xong nhẹ nhõm tới mức nửa đêm gửi tặng tui hẳn 2 hộp súp thưởng cá hồi, ăn no nứt cả bụng mỡ! 🐟✨",
    "Tui nghe đồn ai chạm vào đệm thịt chân mèo của tui liên tiếp 7 lần trong ngày hôm nay là tuần này crush tự động rep story đó nha! 🐾🔮",
    "Tui mới hack được nhật ký của Now: Now bảo khách nhà Now toàn mấy người ngoài đời nhìn mạnh mẽ, giỏi giang nhma bên trong thì thiếu thốn sự vỗ về kinh khủng 🥺🫂",
    "Hôm nọ có ông kia vào hỏi bài xem người yêu cũ có quay lại không, bài ra bảo 'Lo tập trung kiếm tiền đi', ổng nghe lời giờ lên chức quản lý luôn rồi đó, đỉnh hơm! 💼🚀",
    "Sinh ra trong hoàn cảnh bình thường hay đang ở phòng trọ nhỏ chỉ là điểm xuất phát, chẳng có lý do gì cấm bà đối xử với bản thân như một nàng công chúa cả! 👑🌷",
    "Tui bật mí nha: Now không bao giờ dùng văn mẫu AI hay đọc sách chép lại đâu, từng câu từng chữ đều là trực giác con người thấu cảm 100% đó! 🚫🤖"
  ];


  const EN_TAROT_MINI = [
    "🎴 <b>The Fool:</b> Don't let past fears bind you. Take that leap of faith out of your comfort zone! 🌱✨",
    "🎴 <b>The Magician:</b> You already have all the resources you need. Silence that imposter syndrome and act! 🪄🔥",
    "🎴 <b>The High Priestess:</b> The answer you're frantically looking for? Your intuition already knows it. Listen to it 🌙🔮",
    "🎴 <b>The Empress:</b> Reclaim your energy and nurture yourself. When the garden blooms, butterflies arrive naturally 👑🌷",
    "🎴 <b>The Emperor:</b> Being gentle doesn't mean having no boundaries. Re-establish the rules to protect your peace 🛡️⚡",
    "🎴 <b>The Lovers:</b> Don't make permanent choices out of temporary fear. Follow the path that makes your nervous system feel safe 💞⚖️",
    "🎴 <b>The Chariot:</b> Hold the reins of your mind! Once you decide to move forward, no ghost of the past can pull you back 🐎🌟",
    "🎴 <b>Strength:</b> True courage isn't acting tough, it's daring to embrace the vulnerable, trembling parts within you 🦁💖",
    "🎴 <b>The Hermit:</b> Turn down the noise. Stepping back for a deep dialogue with Now is the lantern you need right now 🏮🌌",
    "🎴 <b>Wheel of Fortune:</b> The old cycle of stagnation is closing! Change one tiny habit today to trigger the universe's algorithm of luck 🎡✨",
    "🎴 <b>The Tower:</b> Illusions shattering hurts, but it frees you from building your life on a false foundation. Clear skies are coming ⚡🏰"
  ];

  const EN_GOSSIP = [
    "🤫 <b>Exclusive Gossip:</b> NowNow looks calm and sharp online, but talks to me in a super cheesy baby voice IRL! 😹🍼",
    "🤫 <b>Exclusive Gossip:</b> A client felt so relieved after a late-night session they sent me 2 boxes of premium salmon treats! 🐟✨",
    "🤫 <b>Exclusive Gossip:</b> They say whoever taps my paws 7 times gets a text back from their crush today! 🐾🔮",
    "🤫 <b>Exclusive Gossip:</b> The universe responds to your actions. Changing your route to work tomorrow might bring a new connection! 🧭✨"
  ];

  const CAT_POOL_INDOOR_HOME = [
    "Bà thấy cô gái nhỏ đang ngồi bên bàn Tarot dưới khung cửa sổ thiên văn kia hơm? Sen Now của tui đang chạm tay vào 3 lá bài và quả cầu pha lê để kết nối năng lượng cho khách đó 🔮🌙",
    "Mỗi tối sen Now đều thắp nến bên bàn Tarot dưới cửa sổ thiên văn, vừa ngắm chòm sao Bắc Đẩu vừa trải bài tháo gỡ từng nút thắt cho mấy bà 🕯️🃏",
    "Nhìn bóng lưng nhỏ nhắn của sen Now dưới ánh trăng thương ghê hơm? Ngoài đời nhìn mảnh mai vậy thôi chứ gánh cả bầu trời tâm sự cho hàng trăm khách đó nha 🌙🫂",
    "Tui nằm sưởi ấm bên bếp lửa, còn sen Now thì ngồi ghế tựa ngắm trăng khuyết ngoài cửa sổ... Căn phòng nhỏ này lúc nào cũng bình yên như một thước phim Ghibli vậy á 🎬✨",
    "Ê bà nhìn kỹ mái tóc dài cài nơ của sen Now dưới cửa sổ kìa! Nãy giờ ngồi ngắm sao suy tư chuyện nhân sinh cả buổi chưa chịu đi ngủ luôn á 🌌🎀",
    "Nhiều đêm 2-3 giờ sáng, sen Now vẫn ngồi đúng chiếc ghế kia dưới cửa sổ nghe Voice Note của khách Cú Đêm, còn tui thì nằm cuộn tròn dưới chân giữ ấm cho sen 🦉🕯️",
    "Bà có bao giờ giống cô gái nhỏ dưới khung cửa sổ kia hơm? Ngồi một mình trong đêm yên tĩnh, nhìn lên bầu trời trăng sao và tự hỏi lòng mình thực sự muốn gì... 🌙💭",
    "Mỗi lần thấy bóng lưng sen Now ngồi im lặng bên cửa sổ lâu quá, tui lại lon ton chạy lại nhảy lên đùi sen kêu 'meo~' một tiếng để kéo sen về thực tại 🐾💝",
    "Ánh trăng vàng xuyên qua ô cửa vòm chiếu lên vai áo sen Now đẹp như tranh vẽ luôn ha bà! Ở góc nhỏ này không có sự phán xét, chỉ có sự lắng nghe thôi 🪟✨",
    "Sen Now bảo ngồi dưới cửa sổ ngắm trăng giúp trực giác trong trẻo hơn để kết nối với các lá bài Tarot. Còn tui thì thấy nằm cạnh bếp lửa ấm bụng hơn nhiều! 🔥😹",
    "Kể xấu sen Now xíu nha: Trên Threads nói chuyện Carl Jung ngầu lòi sắc bén vậy thôi, chứ tắt máy quay sang nựng tui toàn giọng em bé sến rện 'cục vàng của mẹ ơi' 😹🍼",
    "Hôm qua tui lén nhảy lên bàn giẫm trúng lá bài The Tower lúc sen Now đang trải bài, làm sen hết hồn tưởng vũ trụ gửi cảnh báo khẩn cấp, ai dè là tui đi tìm pate! 🐾🃏",
    "Sen Now có cái tật hễ khách nhắn tin kể chuyện buồn là ngồi thở dài theo, xong quay qua ôm tui siết chặt cứng ngắc như ôm gối ôm vậy á, nghẹt thở luôn sen ơi! 🫂😹",
    "Bí mật động trời: Mỗi lần Now chốt được ca khách xem xong nhẹ lòng, tui lại được thưởng 1 thanh súp Ciao cá hồi. Nên bà mà book lịch là tui có ăn ngon liền á nha! 🐟✨",
    "2 giờ sáng tui đang nằm cuộn tròn ngủ ngon lành bên bếp lửa thì sen Now bật đèn trải bài ca Cú Đêm, xong tui ngồi gật gù hóng chuyện khách còn chăm chú hơn cả sen! 🦉👀",
    "Tui với sen Now vừa cãi nhau một trận nảy lửa: Tui đòi nằm đè lên cuốn sổ ghi chép, còn sen thì bảo 'tránh ra cho mẹ làm việc'. Kết quả? Tui thắng, nằm chễm chệ giữa bàn luôn! 😼👑",
    "Mỗi lần sen Now ngồi viết bài Threads tâm lý học, tui toàn nằm bên bếp lửa ngáp một cái rõ to để nhắc: 'Viết nhanh lên sen ơi, tới giờ khui pate tối rồi!' ⏰🥫",
    "Sen Now hay bảo tui là 'Trợ lý tâm linh cấp cao', nghe oai ghê chưa? Thực chất công việc chính của tui là sưởi ấm cái thảm nhung và kiểm tra chất lượng hạt mỗi ngày! 🎓🐾",
    "Hồi sáng tui lén cắn thử góc bộ bài Tarot mới của sen Now xem có vị gì, bị sen phát hiện bắt úp mặt vào tường kiểm điểm 10 phút... quê xệ muốn độn thổ luôn á 😿📦",
    "Bà đừng tin vẻ mặt điềm tĩnh của sen Now nha! Có bữa đọc feedback khách khen dễ thương quá, sen cười tủm tỉm một mình suốt cả buổi chiều làm tui tưởng sen trúng số! 🥰📱",
    "Tui để ý cứ hễ trời trở gió se lạnh là sen Now lại nhóm cái bếp lửa này lên, pha ly trà ấm trên bệ lò rồi hai cô trò ngồi nghe nhạc lofi chill tới khuya luôn 🔥🍵",
    "Sen Now dặn tui: 'Ở nhà tiếp khách phải giữ hình tượng mèo đen huyền bí nha con'. Dạ vâng, huyền bí được đúng 3 phút là tui lăn ngửa phơi bụng đòi gãi cằm liền! 🙃😻",
    "Có hôm sen Now mải tư vấn cho khách quên luôn giờ cho tui ăn tối, tui bèn ngồi sát bếp lửa nhìn chằm chằm vào lưng sen bằng ánh mắt hình viên đạn... 5 phút sau có pate liền! 🔫😹",
    "Tui với sen Now có quy ước ngầm: Sen lo gỡ rối nhận thức bằng CBT, còn tui lo phần tỏa năng lượng dễ thương và hút sạch xui xẻo cho khách ghé thăm! 🤝✨",
    "Meo~ Lướt tới tận cuối trang rồi thì ghé vô căn nhà gỗ của tui và sen Now ngồi nghỉ chân xíu đi bà, ngoài kia gió sương lạnh lắm 🔥🏠",
    "Ê bà thấy cái lò sưởi gạch góc phải cháy ấm hơm? Nằm duỗi 4 cái chân măng cụt bên ánh lửa hồng vầy bao nhiêu mệt mỏi tan biến hết trơn 🛋️🔥",
    "Ống khói nhà tui đang nhả toàn trái tim hồng bay lên trời kìa! Gửi hết vía lành, bình an và sự sáng suốt tới cho bà nha ♥✨",
    "Nhìn qua khung cửa sổ vòm bên trái kìa bà... Trăng khuyết treo lơ lửng giữa trời đêm, lòng bà hôm nay đã nhẹ đi được phần nào chưa? 🌙💖",
    "Bà mà chưa muốn đặt lịch liền thì bấm mấy ô ngay bên dưới ghé Threads với IG của sen Now chơi nha, ngày nào sen cũng viết tản văn hay lắm 🌷📱",
    "Trên tường gỗ phía sau có khắc chữ NowNow Tarot in mờ kìa bà, nơi này lúc nào cũng giữ sẵn một ngọn lửa ấm chờ mấy tâm hồn nhiều tâm sự ghé về 🏡🕯️"
  ];

  const EN_CAT_INDOOR_HOME = [
    "Meow~ See that petite girl sitting on the wooden chair under the arched window? That's my human NowNow, quietly gazing at the crescent moon after a deep reading 🌙🪑",
    "Let me spill some tea on NowNow: online she's all sharp Carl Jung psychology, IRL she baby-talks me by the fireplace in the cheesiest voice ever! 😹🍼",
    "Yesterday I stepped right onto The Tower card while Now was shuffling—she thought the universe was sending an urgent warning, turns out I just wanted salmon treats! 🐾🃏",
    "Whenever a late-night reading ends and the client feels relieved, I get rewarded with a tuna puree tube. So booking a session directly feeds this black cat! 🐟✨",
    "Now tells me to maintain a mysterious black-cat aura for guests... which lasts about 3 minutes before I flop belly-up on this velvet rug demanding chin scratches! 🙃😻",
    "Sometimes at 2 AM, Now sits quietly by that moonlit window listening to Night Owl voice notes while I curl up by the hearth keeping her feet warm 🦉🕯️",
    "Come warm your paws by our crackling fireplace! Look at the little hearts floating out of the chimney—sending pure calm straight to your soul ♥🔥",
    "Look at the crescent moon shining through the window onto Now's shoulder... Has your heart started feeling a little lighter tonight? 🌙💖",
    "One time I swished my tail and knocked 3 Tarot cards off the table—and they turned out to be the exact 3 cards answering the client's question! 🎯🔮",
    "If you aren't ready to book a reading yet, tap the social cards right below to hang out on NowNow's Threads & IG 🌷📱"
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
