/* =========================================================================
   NOWNOW TAROT — KHO THOẠI MÈO ĐEN & TRỌN BỘ 78 LÁ TAROT (TỰ NHIÊN • VÔ TRI • HÀI HƯỚC • THẤU HIỂU)
   Đặt file này cùng thư mục với index.html và nownow-cat.json.
   ========================================================================= */

const catTarotMiniCards = [
  "🎴 <b>Kẻ Khờ:</b> Đừng để mấy nỗi sợ cũ níu chân nữa bà. Cứ bước thử một bước mới đi, nhiều khi càng nghĩ kỹ càng chùn, đi đại lại thấy đường sáng 🌱✨",
  "🎴 <b>Nhà Ảo Thuật:</b> Bà có đủ đồ nghề trong tay rồi á, chỉ thiếu mỗi cái gật đầu tin vào bản thân mình thôi. Làm tới đi, tay bà mát lắm 🪄🔥",
  "🎴 <b>Nữ Tu Tối Cao:</b> Thật ra trong bụng bà biết rõ đáp án từ lâu rồi, chỉ là chưa chịu thừa nhận thôi. Tin cái cảm giác đầu tiên thoáng qua lúc yên tĩnh nhất đi 🌙🔮",
  "🎴 <b>Nữ Hoàng:</b> Gom hết năng lượng về chăm lại bản thân đi bà ơi. Ăn ngon, ngủ kỹ, xinh đẹp lên trước đã — mình nở hoa thì chuyện lành tự tìm tới 👑🌷",
  "🎴 <b>Hoàng Đế:</b> Dễ thương với người ta không có nghĩa là ai muốn nói gì, đối xử sao cũng gật. Tới lúc dựng lại hàng rào ranh giới cho đàng hoàng rồi đó 🛡️⚡",
  "🎴 <b>Giáo Hoàng:</b> Khỏi cần cố sống cho vừa khuôn của ai hết bà. Chọn cách sống nào mà tối về đặt lưng xuống bà thấy lòng mình êm nhất là được 📖🕯️",
  "🎴 <b>Đôi Tình Nhân:</b> Đừng chọn đại chỉ vì lúc này đang cô đơn nha. Chọn người hay chọn hướng nào mà ở cạnh nó đầu óc bà được bình yên nhất á 💞⚖️",
  "🎴 <b>Cỗ Xe Chiến:</b> Đã chốt hướng rồi thì chạy thẳng một mạch luôn bà. Cứ ngoái đầu nhìn lại hoài chỉ tổ mệt chứ chuyện cũ đâu tự đổi được 🐎🌟",
  "🎴 <b>Sức Mạnh:</b> Mạnh mẽ đâu phải lúc nào cũng gồng lên bất cần. Dám ngồi xuống nhận mình đang mệt, đang buồn mà vẫn dịu dàng với mình mới là giỏi 🦁💖",
  "🎴 <b>Ẩn Sĩ:</b> Ngoài kia ồn quá thì tắt bớt tiếng đi bà. Lùi lại một nhịp, ở yên với mình một tối là tự nhiên thấy rõ nút thắt nằm đâu liền 🏮🌌",
  "🎴 <b>Bánh Xe Số Phận:</b> Đoạn chững lại này sắp xoay chiều rồi đó bà. Hôm nay thử đổi một thói quen nhỏ xíu thôi là thấy không khí khác hẳn 🎡✨",
  "🎴 <b>Công Lý:</b> Chuyện của ai thì trả về cho người đó gánh đi bà, đừng ôm hết lỗi vào người rồi tự dằn vặt một mình nữa nha ⚖️🕊️",
  "🎴 <b>Người Treo Ngược:</b> Có mấy chuyện bị khựng lại tưởng xui, ai dè là lúc trời giữ bà khỏi đâm đầu vô chỗ dở. Thử lật ngược góc nhìn coi sao 🙃💡",
  "🎴 <b>Cái Chết (Khép Lại):</b> Cánh cửa nào mục quá rồi thì đóng dứt khoát đi bà, đừng giữ hờ nữa. Khép hẳn chương cũ lại thì chương mới mới có chỗ bước vô 🦋🌅",
  "🎴 <b>Cân Bằng:</b> Vết thương nào cũng cần thời gian, đừng ép mình phải hết buồn trong một đêm nha bà. Hôm nay đỡ nặng lòng hơn hôm qua một chút là giỏi rồi 🧪🌈",
  "🎴 <b>Ác Quỷ (Ràng Buộc):</b> Nếu một mối quan hệ hay thói quen làm bà vừa đau vừa không dứt ra được, coi chừng bà đang tự giữ chìa khóa trên tay mà quên mở đó ⛓️🔓",
  "🎴 <b>Tòa Tháp:</b> Sự thật lộ ra lúc đầu hơi choáng thiệt, nhưng thà vỡ một lần cho sáng mắt còn hơn sống mãi trong căn nhà dột nát bà ha ⚡🏰",
  "🎴 <b>Ngôi Sao:</b> Qua hết mấy ngày nặng nề này rồi bà sẽ thấy lòng nhẹ hẫng lại thôi. Điều dịu dàng vẫn đang đi tới, đừng tắt hy vọng sớm nha 🌟🕊️",
  "🎴 <b>Mặt Trăng:</b> Đừng tin mấy nỗi sợ hiện ra lúc nửa đêm nha bà. Đầu óc mệt hay phóng đại chuyện lên lắm, sáng mai tỉnh táo nhìn lại thấy nó nhỏ xíu à 🌕🐺",
  "🎴 <b>Mặt Trời:</b> Mấy chuyện lấn cấn sắp sáng tỏ hết rồi bà ơi! Chuẩn bị tinh thần đón mấy ngày nhẹ đầu và cười tươi trở lại nha ☀️🌻",
  "🎴 <b>Phán Xét (Thức Tỉnh):</b> Đừng trách phiên bản hồi xưa sao khờ quá nữa bà. Lúc đó bà chỉ có chừng đó trải nghiệm, và bà đã cố hết sức mình rồi 🎺💖",
  "🎴 <b>Thế Giới:</b> Chúc mừng bà đi trọn được một chặng khó nhằn! Sau chuyện này bà vừa vững vàng hơn vừa biết rõ mình xứng đáng với điều gì 🌍👑",
  "🎴 <b>Một Gậy:</b> Một tia hứng thú mới đang lóe lên trong đầu bà đó! Khoan tính xa quá, cứ bắt tay làm thử bước nhỏ đầu tiên đi 🔥✨",
  "🎴 <b>Hai Gậy:</b> Đang đứng giữa hai lựa chọn và hơi ngại bước khỏi vùng an toàn đúng hơm? Giữ nguyên chỗ cũ thì êm, nhưng bước ra mới thấy trời rộng 🧭🌅",
  "🎴 <b>Ba Gậy:</b> Mấy thứ bà âm thầm gieo bấy lâu sắp tới ngày có hồi âm rồi đó. Kiên nhẫn thêm một xíu nữa thôi, tàu đang cập bến nha ⛵🌟",
  "🎴 <b>Bốn Gậy:</b> Nhớ tự thưởng cho mình một bữa ngon đi bà! Đi được tới đoạn này rồi, đừng mải chạy tiếp mà quên ăn mừng chuyện mình đã làm được 🎉🏡",
  "🎴 <b>Năm Gậy:</b> Đầu óc đang cãi nhau ỏm tỏi giữa lý trí và cảm xúc đúng hơm? Đừng lao vô tranh hơn thua với ai lúc này, giữ sức cho mình trước đã ⚡🥊",
  "🎴 <b>Sáu Gậy:</b> Chuẩn bị đón một lời khen hoặc một tin vui nhỏ làm bà nở mũi nha! Công sức bà bỏ ra có người nhìn thấy hết đó 🏆✨",
  "🎴 <b>Bảy Gậy:</b> Có hơi nhiều ý kiến trái chiều xung quanh, nhưng nếu bà thấy mình đang làm đúng thì cứ giữ vững lập trường, đừng lung lay nha 🛡️🔥",
  "🎴 <b>Tám Gậy:</b> Mọi thứ sắp chạy nhanh hơn bà nghĩ nhiều đó! Có thể là một tin nhắn bất ngờ hoặc một cơ hội ập tới, sẵn sàng đón nha 💨📩",
  "🎴 <b>Chín Gậy:</b> Mệt rã rời rồi nhưng bà vẫn ráng đứng vững tới tận đây — nể bà thiệt sự. Nghỉ lấy hơi một nhịp rồi đi nốt đoạn cuối nha 🩹💪",
  "🎴 <b>Mười Gậy:</b> Bà đang ôm đồm quá nhiều việc một mình rồi đó! Cái nào không phải trách nhiệm của mình thì đặt bớt xuống đi kẻo sập nguồn 🎒😮‍💨",
  "🎴 <b>Tiểu Đồng Gậy:</b> Cứ giữ sự tò mò hồn nhiên đó nha bà. Thử học một thứ mới hoặc nhắn một lời hỏi thăm vui vẻ, biết đâu mở ra chuyện hay 💌🔥",
  "🎴 <b>Kỵ Sĩ Gậy:</b> Năng lượng đang hừng hực lắm nè, làm việc thì cực cháy, chỉ nhớ đừng quyết định chuyện tình cảm lúc đang nóng vội quá thôi 🐎⚡",
  "🎴 <b>Nữ Hoàng Gậy:</b> Bà cứ tự tin, rạng rỡ đúng chất của mình đi — cái sự ấm áp và thẳng thắn đó là điểm hút người khác nhất luôn á 🌻👑",
  "🎴 <b>Vua Gậy:</b> Tới lúc bà làm chủ cuộc chơi của mình rồi. Nhìn xa ra một chút, chốt rõ mục tiêu rồi cứ thế mà tiến thôi 👑🔥",
  "🎴 <b>Một Cốc:</b> Trái tim bà sắp được rót đầy lại bằng một cảm xúc rất êm và trong trẻo. Mở lòng nhẹ nhàng thôi, điều dễ thương đang tới 💧💖",
  "🎴 <b>Hai Cốc:</b> Sự kết nối đẹp nhất là khi hai người cùng bước về phía nhau, khỏi phải ai chạy theo ai. Bà xứng đáng với một mối quan hệ cân bằng như vậy 🤝💞",
  "🎴 <b>Ba Cốc:</b> Tụ tập với mấy đứa bạn thân làm ly trà sữa nói xấu đời một bữa đi bà! Niềm vui giản dị vậy thôi mà sạc pin cực nhanh 🧋👯‍♀️",
  "🎴 <b>Bốn Cốc:</b> Đang hơi chán đời nên có chuyện tốt đứng ngay trước mặt cũng lười ngó đúng hơm? Ngẩng đầu lên nhìn quanh xíu coi bà ơi ☁️👀",
  "🎴 <b>Năm Cốc:</b> Buồn vì mấy chuyện đã đổ vỡ là bình thường, nhưng nhớ quay lưng lại nhìn nha — sau lưng bà vẫn còn những điều quý giá đang đợi đó 🌧️🌷",
  "🎴 <b>Sáu Cốc:</b> Ký ức cũ ghé thăm làm lòng hơi xao xuyến một xíu. Ôm nó dịu dàng rồi mỉm cười đi tiếp, đừng ở lì trong quá khứ nha bà 🧸🌼",
  "🎴 <b>Bảy Cốc:</b> Trong đầu đang vẽ ra cả chục kịch bản khác nhau đúng hơm? Dừng tưởng tượng lại, chọn đúng một thứ thực tế nhất mà làm trước nha ☁️🎯",
  "🎴 <b>Tám Cốc:</b> Khi một chỗ không còn làm bà thấy đủ đầy nữa, quay lưng bước đi không phải là bỏ cuộc — mà là bà đang tự tôn trọng lòng mình 🌙🚶‍♀️",
  "🎴 <b>Chín Cốc:</b> Điều bà âm thầm mong bấy lâu có tín hiệu rất sáng đó nha! Cứ tận hưởng niềm vui hiện tại, đừng sợ vui quá rồi hết 🥂✨",
  "🎴 <b>Mười Cốc:</b> Bình yên thật sự không nằm ở những thứ phô trương, mà ở cảm giác về nhà thấy nhẹ nhõm, được là chính mình trọn vẹn 🌈🏡",
  "🎴 <b>Tiểu Đồng Cốc:</b> Có thể sắp có một lời nhắn dễ thương hoặc một tín hiệu dịu dàng gõ cửa lòng bà đó. Cứ đón nhận bằng sự nhẹ nhõm nha 💌🐟",
  "🎴 <b>Kỵ Sĩ Cốc:</b> Lãng mạn thì đẹp thiệt, nhưng nhớ đi kèm với hành động thực tế nha bà. Nghe lời ngọt xong vẫn phải nhìn cách họ làm 🌹🌊",
  "🎴 <b>Nữ Hoàng Cốc:</b> Bà tinh tế và thấu cảm tới mức hay gánh luôn cảm xúc của người khác. Thương người xong nhớ giữ lại một góc dịu dàng cho chính mình nha 💙🐚",
  "🎴 <b>Vua Cốc:</b> Giữ cái đầu mát và trái tim ấm — dù ngoài kia sóng gió cỡ nào, chỉ cần bà giữ được nhịp thở đều thì không gì cuốn nổi bà đâu 🌊👑",
  "🎴 <b>Một Kiếm:</b> Sương mù sắp tan rồi bà ơi! Một sự thật rõ ràng sẽ giúp bà dứt khoát hơn hẳn, khỏi phải đoán già đoán non nữa 🗡️💡",
  "🎴 <b>Hai Kiếm:</b> Bà đang bịt mắt không muốn chọn vì sợ chọn sai đúng hơm? Nhưng không chọn gì cả cũng là một cách tự làm mình kẹt lại đó ⚖️🌫️",
  "🎴 <b>Ba Kiếm:</b> Chỗ nào còn nhói thì cứ cho phép mình thấy đau một chút rồi để nó lành hẳn. Cố dán băng keo lên vết xước cũ chẳng giúp nó biến mất đâu 💔🩹",
  "🎴 <b>Bốn Kiếm:</b> Tắt bớt thông báo, ngủ một giấc thật sâu đi bà ơi. Cái đầu bà chạy hết công suất mấy hôm nay rồi, nghỉ một nhịp không có trễ chuyến nào đâu 🛌🌙",
  "🎴 <b>Năm Kiếm:</b> Có mấy cuộc tranh cãi thắng xong cũng chẳng thấy vui, chỉ thấy mệt. Trận nào không đáng thì bỏ qua, giữ sự bình yên của mình lời hơn 🌬️🕊️",
  "🎴 <b>Sáu Kiếm:</b> Bà đang rời khỏi vùng nước động để qua bờ êm hơn rồi đó. Lòng còn hơi tiếc chút xíu nhưng đi tiếp là quyết định sáng suốt nhất ⛵🌤️",
  "🎴 <b>Bảy Kiếm:</b> Đừng tự lừa mình bằng mấy lý do nghe cho êm tai nữa bà. Nhìn thẳng vô sự thật một lần, bà sẽ thấy mình đỡ bị dắt mũi hẳn 🔍🦊",
  "🎴 <b>Tám Kiếm:</b> Cảm giác bế tắc phần lớn do chính mấy suy nghĩ 'lỡ đâu...' tự trói bà lại thôi. Tháo cái băng bịt mắt ra là thấy đường thoát ngay trước chân 🎀🔓",
  "🎴 <b>Chín Kiếm:</b> Mấy chuyện bà đang lo mất ngủ thực tế chưa tới mức tệ như đầu óc bà tự hù đâu. Hít sâu một hơi, để mai sáng rồi tính tiếp nha 🌙🫂",
  "🎴 <b>Mười Kiếm:</b> Chạm đáy rồi thì từ đây chỉ có đi lên thôi bà ơi! Đêm tối nhất sắp qua, bình minh ở ngay phía trước rồi 🌅✨",
  "🎴 <b>Tiểu Đồng Kiếm:</b> Thấy gì lấn cấn cứ hỏi thẳng, tìm hiểu cho rõ ngọn ngành đi bà — đỡ mất công nằm đoán cả tuần 🔎💨",
  "🎴 <b>Kỵ Sĩ Kiếm:</b> Lúc đang bực dễ buông lời sắc làm đau cả hai bên lắm. Chậm lại 10 giây trước khi bấm gửi tin nhắn nha bà ⚡💬",
  "🎴 <b>Nữ Hoàng Kiếm:</b> Cứ thẳng thắn, rõ ràng và tỉnh táo như vậy nha bà! Ai thật lòng sẽ nể sự rạch ròi đó, còn ai mập mờ tự khắc phải lui ❄️👑",
  "🎴 <b>Vua Kiếm:</b> Lúc này cần cái đầu lạnh để chốt hạ cho gọn. Đặt cảm xúc sang một bên 5 phút, nhìn vào sự thật trần trụi là bà biết ngay phải làm gì ⚔️🧠",
  "🎴 <b>Một Tiền:</b> Một cơ hội rất thực tế về công việc hoặc tài chính đang mở ra đó bà. Nắm lấy và chăm chút từ từ, hạt này nảy mầm chắc lắm 🪙🌱",
  "🎴 <b>Hai Tiền:</b> Đang xoay như chong chóng giữa mấy đầu việc cùng lúc đúng hơm? Ưu tiên việc quan trọng nhất trước, đừng tự ép mình làm siêu nhân 🎪⚖️",
  "🎴 <b>Ba Tiền:</b> Cứ làm kỹ từng chi tiết nhỏ đi bà, tay nghề và sự chỉn chu của bà đang âm thầm tạo ra uy tín rất xịn đó 🛠️✨",
  "🎴 <b>Bốn Tiền:</b> Giữ chắc những gì mình có là tốt, nhưng đừng vì sợ mất mà nắm chặt quá tới mức không còn tay đón cái mới nha bà 🤲🪙",
  "🎴 <b>Năm Tiền:</b> Giai đoạn hơi chật vật hoặc thấy lẻ loi này chỉ là tạm thời thôi. Đừng ngại mở lời nhờ giúp đỡ — cánh cửa ấm áp vẫn ở ngay sát bên ❄️🚪",
  "🎴 <b>Sáu Tiền:</b> Cho đi vừa sức và nhận lại cho xứng đáng nha bà. Mối quan hệ hay công việc nào chỉ có một chiều cho đi thì sớm muộn cũng cạn ⚖️💛",
  "🎴 <b>Bảy Tiền:</b> Chưa thấy kết quả liền không có nghĩa là công cốc đâu bà. Cây đang bén rễ dưới đất á, kiên nhẫn chăm thêm chút nữa là tới mùa hái 🌿⏳",
  "🎴 <b>Tám Tiền:</b> Cứ đều đặn mài giũa từng ngày như vầy là chuẩn bài rồi. Không cần ồn ào, tới lúc đủ độ chín bà tự khắc tỏa sáng 🔨💎",
  "🎴 <b>Chín Tiền:</b> Độc lập, tự chủ và biết tự làm mình vui — trạng thái này hợp với bà cực kỳ luôn! Tự thưởng cho bản thân chút gì xinh xắn đi nha 🍇👑",
  "🎴 <b>Mười Tiền:</b> Mọi nỗ lực bền bỉ của bà đang xây nên một nền tảng rất vững cho đường dài. Cứ đi chắc từng bước như vậy nha 🏛️✨",
  "🎴 <b>Tiểu Đồng Tiền:</b> Có một kỹ năng hoặc hướng làm ăn mới rất đáng để bà nghiêm túc học thử đó. Chậm mà chắc, đi tới đâu ăn tới đó 📚🪙",
  "🎴 <b>Kỵ Sĩ Tiền:</b> Không cần chạy đua với ai hết bà ơi. Đi chậm hơn người ta một chút nhưng bước nào chắc bước đó mới là người về đích đẹp nhất 🐢🌾",
  "🎴 <b>Nữ Hoàng Tiền:</b> Biết lo cho thực tế, biết nấu bữa ngon, biết giữ ví và giữ lòng mình ấm — đó mới là sự sang trọng bền nhất 🌿💛",
  "🎴 <b>Vua Tiền:</b> Sự ổn định và đủ đầy đang nằm trong tầm tay bà. Giữ kỷ luật nhẹ nhàng mỗi ngày, mọi thứ sẽ vào guồng cực êm 👑🪙"
];

let catPassiveDialogues = [
  "Meo~ Tui vừa nhìn chằm chằm vào bức tường 10 phút... không phải thấy ma đâu, tại tui quên mình định đi đâu á 👁️👄👁️🐾",
  "Gãi đúng chỗ dưới cằm tui rồi! Lát xem bài xong nhớ nhắc Now mua 2 thanh súp cá ngừ trả công nha 🐾🐟",
  "Tui là mèo canh tiệm đàng hoàng chứ bộ cục bông hả mà chọt hoài... nhma vuốt thêm cái nữa đi, cũng êm á 😻✨",
  "Lương tháng của tui ở tiệm Now là 3 bữa hạt với đặc quyền nằm đè lên bộ bài lúc Now đang bận 😹🎴",
  "Hôm nay tui tính đi tập thể dục cho eo thon, xong nghĩ lại thấy tròn tròn ôm mới đã nên thôi đi ngủ tiếp 🛌🐾",
  "Á nha! Chọt trúng bụng tui rồi! Không có mập đâu, lông mùa này nó bung lên vậy thôi đó 😾❄️",
  "Tui mới tự đuổi cái đuôi mình 5 vòng xong chóng mặt ngang, đời đôi khi cũng y chang vậy ha bà 🌀😹",
  "Ngồi canh web từ sáng tới tối mỏi nhừ 4 cái chân măng cụt rồi, bà thương tui thì vuốt đầu cái coi 😿🛋️",
  "Thấy đôi mắt vàng của tui hơm? Ban đêm sáng trưng, chuyên soi mấy bà hay thức khuya tự nghĩ chuyện buồn đó 👀🔦",
  "Đừng nhìn tui bằng ánh mắt đó, tui chỉ có 1 tế bào não thôi và hiện tại nó đang bận nghĩ tới hộp pate tối nay 🧠🥫",
  "Chạm nhẹ tay thôi sen, rung cái chuông vàng trên vòng cổ đỏ của tui giờ! Sáng Now mới thắt cho gọn gàng đó 🔔✨",
  "Nãy có con bướm ảo bay ngang định vồ mà nhớ đang trong ca trực nên phải ngồi im giữ thể diện nè 🦋😼"
];

const CAT_POOL_CBT_JUNG = [
  "Thôi đừng gồng kiểu 'tui ổn, sao cũng được' nữa bà ơi. Giấu người ngoài được chứ sao qua mắt được con mèo đen này 🐾",
  "Hay suy nghĩ nhiều không phải tại bà rảnh đâu, tại hồi trước từng bị đau nên giờ đầu óc cứ phải phòng xa trước cho chắc á 🕯️",
  "Bà hay sợ người ta phật ý nên toàn tự nuốt ấm ức vô trong đúng hơm? Thương người vừa thôi, chừa phần thương mình nữa nha 🌱💖",
  "Không phải bà vô cảm đâu. Tại trước giờ nhạy cảm quá, mệt quá nên lòng nó tự ngắt cầu dao nghỉ tạm một chút cho đỡ đau thôi 🧠🔋",
  "Đôi khi chuyện gì đó chưa thành không phải do bà xui đâu, mà do lúc này nó chưa hợp với sức chứa của mình thôi à 🔮",
  "Thứ làm bà kiệt sức nhất không phải chuyện đã qua, mà là tối nào nằm xuống bà cũng tự tua lại nó cả trăm lần trong đầu á 🌙",
  "Nỗi sợ nào bà càng né không dám gọi tên ra, nó càng âm thầm kéo bà đi vòng vòng hoài luôn 🕯️🐾",
  "Bà hay mặc định người ta cũng tử tế giống mình xong rồi tự hụt hẫng đúng hơm? Nhìn cách họ làm với bà kìa, đừng nghe lời hứa suông 🪞",
  "Từ chối người khác mà cứ thấy áy náy là bà đang dễ tính với thiên hạ quá rồi đó. Tập nói không đi bà, nhẹ người lắm 🛡️✨",
  "Đừng vì tiếc 1-2 năm đã lỡ dành cho ai đó mà cố chịu đựng thêm mấy năm nữa nha bà. Sai thì dừng sớm đỡ đau hơn ⏳✂️",
  "Nhiều lúc bà nhớ một người không phải vì còn yêu nhiều đâu, chỉ là quen có họ mỗi ngày rồi nên thiếu thói quen đó thôi 🌊",
  "Vừa muốn được thương mà vừa sợ bị tổn thương, thành ra cứ đẩy người ta ra xong lại mong họ đừng đi đúng hơm 🥺",
  "Mấy hôm đang mệt rã rời thì đừng ngồi tự chấm điểm cuộc đời mình nha bà. Ngủ một giấc xong mai nhìn lại thấy khác liền 🔋🌷",
  "Biết mình đang buồn đã tốt, hiểu vì sao mình buồn càng tốt, nhưng nhớ đừng tự mắng mình vì chuyện đó nha bà ✨",
  "Cầu toàn quá nhiều khi không phải vì siêng đâu, mà tại sợ làm sai rồi bị người ta chê á 🎭🐾",
  "Nếu cùng một kiểu chuyện buồn mà cứ lặp lại với mấy người khác nhau, chắc tới lúc bà dừng lại xem mình đang vướng ở đâu rồi 🔄",
  "Đói bụng là đầu óc hay nghĩ tiêu cực lắm nha. Hôm nào tụt mood quá cứ ăn tô gì nóng nóng trước rồi tính tiếp 🍲🐾",
  "Cảm xúc càng cố đè xuống thì tới lúc nó trào lên càng mệt. Có buồn thì cứ khóc một trận hoặc kể ra cho nhẹ nha bà 🎈",
  "Có những ngày chỉ cần ngủ dậy, ăn uống đàng hoàng và không tự dằn vặt mình đã là giỏi lắm rồi á 🏆💖",
  "Linh cảm thật nó êm lắm, nói một câu là bà thấy rõ liền. Còn lo âu thì lúc nào cũng ồn ào giục bà phải cuống lên ngay lập tức 🧘‍♀️🔮",
  "Bà đâu có trách nhiệm phải làm vừa lòng tất cả mọi người. Lo cho tâm trạng của bà trước tiên đi đã 👑",
  "Đừng lấy phiên bản tỉnh táo bây giờ đi phán xét bản thân hồi xưa sao khờ quá nha bà — nhờ cú vấp đó bà mới vững được như hôm nay á 🫂✨",
  "Thấy mọi thứ đang im ắng hẳn lại, cứ coi như trời cho bà chút khoảng trống để thở và sắp xếp lại lòng mình nha 🌌",
  "Bà không cần phải giải thích sự lựa chọn của mình với người vốn dĩ chẳng muốn hiểu đâu. Đỡ tốn nước bọt lắm bà ơi 🍵🛡️"
];

const CAT_POOL_LOVE_DECODE = [
  "Đứa nào làm bà khóc sưng mắt tối qua đâu, chỉ mặt ra đây tui xòe móng mèo đen rung chuông dằn mặt giùm cho 😾🐾",
  "Mập mờ không chịu rõ ràng hả? Để tui rung cái chuông vàng trên cổ gọi đúng người tử tế tới thay thế luôn cho lẹ 🔔💘",
  "Người ta không đủ sức giữ lời hứa thì thôi bà ơi, để Hoàng Thượng Mèo Đen ngồi đây gánh bớt nỗi buồn cho bà nhẹ vai nha 🐾🫂",
  "Bắt quả tang định thoát ra vào coi trang cá nhân người ta nữa đúng hơm?! Cất máy xuống ngay, coi xong lại mất ngủ bây giờ 🛑😿",
  "Không trả lời tin nhắn chính là câu trả lời rõ nhất rồi bà ơi. Đừng tự mở phòng PR biện minh 'chắc ảnh bận' giùm người ta nữa 📱💔",
  "Cứ chăm cho cuộc sống của mình vui vẻ, xịn xò trước đi bà, tự khắc người tử tế sẽ tới gõ cửa 🌺🦋",
  "Lúc bình yên đi ăn đi chơi hợp nhau dễ òm. Tới lúc cãi nhau coi họ có chịu ngồi xuống nói chuyện tử tế không mới quan trọng ⚖️🔥",
  "Khi nào bà hết sốt ruột chuyện phải có người yêu, lúc đó thần thái bà thoải mái hẳn, tự nhiên gặp đúng tần số à ✨👑",
  "Người thật lòng thương bà sẽ không để bà phải thức tới 2h sáng đi đoán xem mình đứng ở đâu trong lòng họ đâu 💡💖",
  "Mệt nhất của kiểu mập mờ là người ta cho bà 1 phần hy vọng lửng lơ, còn 9 phần còn lại bà tự vẽ thêm trong đầu 🎨🌫️",
  "Lúc họ cô đơn thì nhắn ngọt xớt, lúc bà cần thì lặn mất tăm... Tỉnh lại nha bà, họ chỉ tìm tới lúc rảnh thôi 🍞🚨",
  "Cãi nhau xong im lặng bỏ mặc bà tự suy diễn mấy ngày liền không phải điềm tĩnh đâu, mà là né tránh trách nhiệm đó 🧊🛑",
  "Ở cạnh ai mà lúc nào cũng phải rón rén lựa lời vì sợ họ giận thì mệt gần chết chứ yêu đương gì nổi bà ơi 🥺🥀",
  "Người yêu cũ im bặt mấy tháng rồi tự dưng nhắn 'em ngủ chưa'... Khoan vội mềm lòng, coi người ta đã đổi tính chưa đã nha 📻🔍",
  "Tim đập thình thịch lúc ở cạnh ai đó chưa chắc là định mệnh đâu bà, nhiều khi là hệ thần kinh đang báo động bất an đó 💓⚠️",
  "Bà đang thương con người thật của họ bây giờ, hay thương cái phiên bản tốt đẹp bà hy vọng tương lai họ sẽ đổi vì bà? 💭🪞",
  "Ngày nào cũng đi đúng một lịch trình cũ thì khó gặp nhân tố mới lắm. Cuối tuần thử đổi quán cafe ngồi coi sao bà 🛵✨",
  "Thấy người ta đăng story buồn vu vơ cái bà lại nghĩ viết cho mình đúng hơm? Có khi họ chỉ đang đói bụng thôi đó bà ơi 😹",
  "Đừng tự biến mình thành chỗ dựa miễn phí cho một người chưa chịu lớn rồi nghĩ đó là hy sinh vì tình yêu nha 🚫",
  "Một người cứ đuổi theo hỏi cho rõ, một người cứ lùi lại im lặng — cặp đó càng cố kéo càng kiệt sức cả đôi 🏃‍♀️🌀",
  "Ở cạnh người trưởng thành dễ chịu lắm: họ không ép bà phải giống họ, càng không bao giờ hạ thấp bà để tỏ ra mình giỏi hơn 🌿🤝",
  "Ai thật sự muốn ở bên bà thì bận cỡ nào họ cũng tự tìm cách tới, không để bà đứng đợi hoài trong mưa đâu ☔🚗",
  "Cắt liên lạc không phải để thử lòng xem họ có chạy theo không, mà để đầu óc bà có khoảng yên tĩnh cai dần thói quen nhớ họ á ✂️🧘‍♀️",
  "Đừng yêu một người chỉ vì tiềm năng của họ nha bà — bà đang tìm bạn đồng hành chứ có làm nhà đầu tư mạo hiểm đâu 📉💔",
  "Người ta chỉ lịch sự với bà giống như lịch sự với mọi người khác thôi, khoan vội tự cộng thêm điểm ngoại lệ nha bà ơi 🚦😿",
  "Yêu đúng người là càng yêu bà càng thấy mình xinh lên, nhẹ đầu hơn — chứ không phải ngày nào mắt cũng sưng húp vì khóc 🌷✨",
  "Họ muốn nhắn thì đi vệ sinh cũng nhắn được, còn không muốn thì cầm điện thoại cả ngày vẫn kêu 'anh bận quá' đó bà 📱😒"
];

const CAT_POOL_CAREER_LIFE = [
  "Đâu có ai mới ra đời đã biết liền mình hợp nghề gì đâu bà. Cứ làm, cứ va vấp một hồi mới biết mình lì đòn với việc nào nhất 💪🔥",
  "Việc nào mà sáng nào ngủ dậy bà cũng thấy ngán ngẩm, vắt kiệt sức thì lương cao mấy cũng nên tính đường lui dần nha 🏥💼",
  "Tuổi đôi mươi thấy chênh vênh là chuyện bình thường lắm bà. Có lúc mù mờ vậy mới chịu dừng lại xem mình thật sự muốn đi đâu 🧭🌫️",
  "Bà hay tự áp lực là tại lấy cảnh hậu trường lộn xộn của mình đi so với mấy tấm hình đẹp nhất người ta đăng lên mạng đó 📱🎭",
  "Đợi tới lúc 'sẵn sàng 100%' chắc đợi tới già luôn bà ơi. Cứ bắt tay vô làm trước đi, làm tới đâu tự tin mọc ra tới đó 🛠️🌟",
  "Chỗ làm nào suốt ngày nói xấu, dìm nhau thì bà cứ âm thầm học thêm kỹ năng rồi kiếm bến đỗ khác tử tế hơn nha 🦅💼",
  "Muốn lương cao hay muốn được tôn trọng đều phải biết tự nâng giá trị và đàm phán với cuộc đời nha bà, ngồi im chờ là lỗ á 📈⚡",
  "Mấy ca đặt khung Cú Đêm (0h - 4h) lúc đầu khóc sướt mướt, sáng hôm sau toàn nhắn khoe ngủ một giấc tới trưa ngon lành luôn 🌙✨",
  "Chăm sức khỏe, học thêm thứ mình thích với giữ đầu óc nhẹ nhàng là mấy khoản đầu tư không bao giờ lỗ vốn nha bà 🌿💖",
  "Hồi trước có bà khách vô chỉ định xem 15 phút cho biết, xong hợp cạ quá hai đứa ngồi gỡ tới tận 2 tiếng cười muốn xỉu luôn 😹⏳"
];

const CAT_POOL_CUTE_SASSY = [
  "Thấy chiếc vòng cổ đỏ chuông vàng của tui hơm? Đeo vô để đi tuần quanh web xua mấy đứa red flag giùm khách nhà Now đó 🔔😼",
  "Dáng tui thanh mảnh hiền khô vậy thôi chứ vẫy đuôi một cái là quét sạch muộn phiền của bà liền á 🐾✨",
  "Ủa sao tui cứ chạy theo đom đóm hoài? Tại chạy vậy cho dẻo chân còn giữ năng lượng tốt canh web giùm bà đó 😹✨",
  "Chạm vô tui một cái tui rung chuông vàng tặng bà nghe nè! Nhìn mặt lạnh lùng vậy thôi chứ lòng tui mềm xỉu 💖🔔",
  "Lúc dạo quanh web tui tung tăng đuổi đom đóm gọi vía lành cho bà, còn về phòng trà là cuộn tròn bên bếp lửa sưởi cho êm 🐾✨",
  "Ai kêu mèo đen khó gần? Tui ăn hạt vị cá hồi đều đặn nên bộ lông đen mượt mà, chạy dạo khắp web không biết mệt luôn đó 🐟🐈‍⬛",
  "Chạm vô tui tui kêu meo ngọt xớt tặng bà, còn kéo xuống phòng trà là tui chạy tót vô thảm đỏ đón bà liền luôn nha 💖🐾",
  "Bà khỏi sợ cô đơn nữa nha, có Hoàng Thượng Mèo Đen đeo chuông vàng đi tuần quanh màn hình bảo kê từ sáng tới khuya luôn 🛡️😼",
  "Meo~ Tui vừa nhìn chằm chằm vào bức tường 10 phút... không phải thấy ma đâu, tại tui quên mình định đi đâu á 👁️👄👁️🐾",
  "Gãi đúng chỗ dưới cằm tui rồi! Lát xem bài xong nhớ nhắc Now mua 2 thanh súp cá ngừ trả công nha 🐾🐟",
  "Tui là mèo canh tiệm đàng hoàng chứ bộ cục bông hả mà chọt hoài... nhma vuốt thêm cái nữa đi, cũng êm á 😻✨",
  "Lương tháng của tui ở tiệm Now là 3 bữa hạt với đặc quyền nằm đè lên bộ bài lúc Now đang bận 😹🎴",
  "Hôm nay tui tính đi tập thể dục cho eo thon, xong nghĩ lại thấy tròn tròn ôm mới đã nên thôi đi ngủ tiếp 🛌🐾",
  "Á nha! Chọt trúng bụng tui rồi! Không có mập đâu, lông mùa này nó bung lên vậy thôi đó 😾❄️",
  "Tui mới tự đuổi cái đuôi mình 5 vòng xong chóng mặt ngang, đời đôi khi cũng y chang vậy ha bà 🌀😹",
  "Ngồi canh web từ sáng tới tối mỏi nhừ 4 cái chân măng cụt rồi, bà thương tui thì vuốt đầu cái coi 😿🛋️",
  "Thấy đôi mắt vàng của tui hơm? Ban đêm sáng trưng, chuyên soi mấy bà hay thức khuya tự nghĩ chuyện buồn đó 👀🔦",
  "Đừng nhìn tui bằng ánh mắt đó, tui chỉ có 1 tế bào não thôi và hiện tại nó đang bận nghĩ tới hộp pate tối nay 🧠🥫",
  "Chạm nhẹ tay thôi sen, rung cái chuông vàng trên vòng cổ đỏ của tui giờ! Sáng Now mới thắt cho gọn gàng đó 🔔✨",
  "Nãy có con bướm ảo bay ngang định vồ mà nhớ đang trong ca trực nên phải ngồi im giữ thể diện nè 🦋😼",
  "Ai bảo mèo đen là xui là chưa gặp tui rồi! Tui chuyên hút vía xui với mấy chuyện bực mình ra khỏi đời bà đó 🍀🐈‍⬛",
  "Nãy giờ lướt web mà cau mày căng quá nha bà! Giãn cái chân mày ra, thở ra một hơi dài coi nào 😊🌸",
  "Nếu bà đang nằm nghiêng cầm điện thoại thì coi chừng rớt vô mặt nha, tui chứng kiến nhiều ca lắm rồi á 📱😹",
  "Tui vừa ngáp một cái, không phải chán bà đâu, tại góc nhỏ này ấm quá làm buồn ngủ dễ chịu á (￣o￣) zzZ",
  "Ghé nhà Now thì cứ để hết mệt mỏi ngoài cửa đi bà, vô đây ngồi chill với tui một xíu 🛋️⚡",
  "Hôm qua tui lỡ giẫm lên bàn phím gửi 'asdfghjkl' cho khách, ai dè khách tưởng mật mã vũ trụ khen hay quá trời ⌨️😹",
  "Hôm nay miễn phí nựng đầu trọn gói cho mấy bà ghé NowNow nha, bấm thoải mái không tính phí đâu 👑💖",
  "Mỗi lần bà thở dài là cọng râu tui tự động rung lên liền. Có chuyện gì ấm ức kể ra đi để Now gỡ phụ 📡🐱",
  "Lâu lâu cho phép mình vô tri như con mèo nằm phơi nắng đi bà, bắt đầu óc chạy tăng ca miết sao chịu nổi ☀️🐾",
  "Tui vừa bấm quẻ bằng chân mèo: Quẻ báo hôm nay bà sắp bỏ xuống được một cục đá nặng trong lòng đó 🎉🐾",
  "Bà bấm tui miết luôn á? Định kiểm tra xem kho thoại của tui dài tới đâu đúng hơm, còn nhiều lắm nha 😼📜",
  "Nhiều lúc tui tự hỏi nếu tui biết nói tiếng người thì tui sẽ nói gì... chắc là 'mở hộp pate nhanh lên' 🥫😹",
  "Tui ngồi đây không biết giải toán, không biết làm Excel, nhưng biết ngồi im nghe bà than thở cả buổi không chán 🫂🐾",
  "Coi cái tướng tui ngồi nghiêm túc vậy thôi chứ trong đầu đang phát nhạc thiếu nhi lặp đi lặp lại đó 🎵😹",
  "Bà có thấy hôm nay mình đẹp hơn hôm qua một chút không? Tui thấy đó, không nịnh đâu nha ✨😻",
  "Thôi đừng uống mỗi trà sữa trừ cơm nữa bà ơi, tui nhìn là biết bụng bà đang kêu rột rột rồi kìa 🧋😾",
  "Cứ mỗi lần thấy ai vào web lúc khuya là tui lại bật đèn mắt sáng trưng lên ngồi canh cùng luôn 🌙💡",
  "Tui đã chứng kiến 1001 kiểu tình yêu từ trên cái góc màn hình này rồi, ca nào tui cũng thấy thương hết trơn 🐾💖",
  "Nãy định nhảy lên đầu chữ NowNow Tarot ngồi cho oai mà sợ rớt xuống quê nên thôi đứng dưới này vẫy đuôi 😹✨",
  "Bà biết mèo với người khác nhau chỗ nào không? Mèo mệt là ngủ liền, còn người mệt vẫn ráng cầm điện thoại suy nghĩ 🛌📱"
];

const CAT_POOL_GUIDE_BOOKING = [
  "Bà ngại gọi trực tiếp hả? Chọn 'Voice Note 2 chiều' ở Bước 2 nha, vừa nằm đắp chăn vừa gửi voice tâm sự riêng tư cực kỳ 🎙️🛌",
  "Còn muốn nói chuyện trực tiếp gỡ rối liền và có video ghi lại để nghe sau thì chọn 'Gọi Google Meet' nha bà 💻✨",
  "Ở nhà Now không có bắt đặt cọc trước đâu. Nói chuyện tới khi bà thấy thông suốt, nhẹ lòng mới dừng đồng hồ tính phí ⏳💝",
  "Bà bấm mở Hộp Thư Feedback coi thử đi, toàn ảnh chụp tin nhắn thật của khách sau khi xem bài xong á, đọc ấm lòng xỉu 📱🔥",
  "Mấy bài viết trên Threads của Now toàn mấy chục tới 200K view, bà bấm mở Tạp Chí Tâm Thức đọc thử vài bài là hiểu gu liền 🧵📖",
  "Chưa biết chọn bao nhiêu phút hả? Kéo thử thanh trượt ở dưới đi bà, kéo tới đâu tui gợi ý xem hợp với chuyện gì tới đó liền 🎚️🐾",
  "Nhớ chạm chọn mấy chủ đề ở Bước 2 (chọn nhiều chủ đề cùng lúc được luôn nha), lát bấm Đặt lịch nó tự chép sẵn cho bà khỏi gõ lại 📋✨",
  "Thanh điều hướng trên cùng dẫn thẳng tới từng chương đặt lịch, hồi âm với phòng trà của tui luôn cho lẹ nè bà 🧭",
  "Góc trên bên phải có nút EN/VI kìa bà, bấm phát là đổi ngôn ngữ cả trang siêu mượt luôn á 🌍",
  "Xem bài xong Now gửi lại đủ ảnh chụp trải bài kèm file ghi âm riêng, sau này buồn buồn mở nghe lại vẫn thấm 💌🎧",
  "Chuyện dài hay rối cỡ nào cũng đừng ngại kể nha bà. Now nghe quen cả mấy nghìn giờ rồi, cứ kể tới đâu tụi mình gỡ tới đó 🤝💖",
  "Ở Now là trò chuyện 1:1 người thật việc thật, lắng nghe kỹ câu chuyện của riêng bà chứ không nói mấy câu chung chung sáo rỗng đâu 🕯️",
  "Bà không cần đưa tên thật, ngày sinh hay ảnh mặt gì hết nha. Riêng tư tuyệt đối luôn 🔒✨",
  "Trong Hộp Thư Feedback có 2 tab lận: 1 bên là ảnh chụp tin nhắn khách gửi, 1 bên là hồi âm mới nhất cập nhật trực tiếp từ web ⭐",
  "Nhiều bà sợ chưa biết đặt câu hỏi sao thì khỏi lo nha. Bà chỉ cần kể sơ chuyện đang vướng, Now sẽ tự dẫn dắt cùng bà 🕯️🌷",
  "Lúc bấm nút Đặt lịch qua Messenger hay Instagram, nội dung tự chép sẵn rồi, qua khung chat bà chỉ việc Dán rồi gửi thôi ⚡📲",
  "Ở Chương Hồi Âm có đủ thư khách gửi trực tiếp từ web lẫn 52 ảnh tin nhắn thật luôn, bà bấm qua lại hai tab đọc cho ấm lòng nha 🕊️💌",
  "Xem bài 1 lần là làm bạn luôn, sau này có đêm nào tủi thân hay vướng chuyện nhỏ cứ nhắn tâm sự 0đ với Now thoải mái nha 💝🤝"
];

const CAT_HOURLY_DIAGNOSTICS = {
  "dawn": [
    "Sáng sớm rồi nè bà ơi! Hít sâu một hơi, chuyện cũ hôm qua bỏ lại sau lưng cho ngày mới nhẹ nhàng nha ☀️🌱",
    "Chào buổi sáng bà đẹp! Nhớ uống ly nước ấm cho tỉnh người rồi hẵng làm việc nghen ☕🐾",
    "Dậy sớm vầy là chuẩn bị đi học, đi làm hay trằn trọc cả đêm chưa ngủ được dạ bà? Thương mình một chút nha 🥺🌅",
    "Sáng sớm mát mẻ lắm, mở cửa sổ hít chút gió trời cho đầu óc thoáng ra nha bà 🌤️🍃",
    "Sáng nay tui dậy sớm hơn cả gà trống... để đòi ăn sáng xong lăn ra ngủ tiếp đó bà 😹☀️"
  ],
  "morning": [
    "Đang ngồi chỗ làm hay trên lớp mà đầu óc cứ trôi đi đâu đúng hơm? Thở đều lại rồi làm từng việc một nha 💻🌤️",
    "Sáng ra mà việc dí quá thì nghỉ mắt 5 phút ngó tui nè, đừng để căng thẳng quá nha bà 🐱✨",
    "Giữa buổi sáng rồi, thẳng lưng lên, thả lỏng hai bờ vai đang gồng cứng ra nào bà ơi 🧘‍♀️💛",
    "Nếu sáng nay thấy nặng lòng vì một tin nhắn chưa thấy trả lời, cứ cất điện thoại làm việc của mình trước đi nha 📵💪",
    "Sáng nay trời đẹp ha bà, nhớ đừng để chuyện của người không đáng làm hỏng nguyên ngày vui của mình nha 🌤️🌷"
  ],
  "noon": [
    "Tới giờ ăn trưa rồi bà ơi! Có buồn chuyện gì cũng phải ăn no cái bụng trước, để đói dễ nghĩ quẩn lắm á 🍱🥢",
    "Chợp mắt nghỉ trưa 15-20 phút đi bà, chiều còn có sức mà tỉnh táo 🔋💤",
    "Trưa nay ăn gì ngon hơm bà? Đừng uống mỗi ly trà sữa trừ cơm nha, tui nhìn thấy hết đó 🧋😾",
    "Giờ nghỉ trưa yên tĩnh vầy mà mở Tạp Chí Tâm Thức của Now đọc vài bài là hợp cực kỳ luôn 🧵✨",
    "Cơm trưa xong là tới giờ bụng căng mắt trùng — tui cũng đang cố mở mắt canh web cùng bà nè 😴🐾"
  ],
  "afternoon": [
    "Tầm 2-4h chiều hay tụt năng lượng lắm, thèm ngọt thì ăn miếng bánh rồi làm tiếp nha bà 🍰🐾",
    "Sắp hết giờ làm rồi, cố thêm chút nữa thôi! Tối về thả lỏng hết ra rồi tâm sự với Now nha 🌇✨",
    "Chiều nắng dịu rồi, trong lòng còn chuyện gì cấn từ sáng tới giờ thì đặt lịch tối gỡ luôn cho nhẹ đầu ⏳💌",
    "Uống thêm ngụm nước đi bà ơi, nhìn màn hình từ trưa tới giờ khô mắt rồi kìa 💧👀",
    "Giờ này đầu óc hay hơi lơ mơ đúng hơm? Vươn vai một cái giống mèo duỗi lưng đi, tỉnh liền 🐈‍⬛✨"
  ],
  "evening": [
    "Về tới nhà rồi thì bỏ hết mệt mỏi ngoài đường lại đi nha, ở đây bà cứ thoải mái nói thật lòng mình 🛋️💖",
    "Ăn tối chưa bà? Nếu lòng còn vướng chuyện gì thì kéo xuống chọn số phút nhắn Now nghen 🍲✨",
    "Buổi tối là giờ của riêng bà đó, đừng mang chuyện bực mình ở công ty hay người không xứng lên giường ngủ cùng nha 🛁🌙",
    "Tầm tối vầy bật Voice Note 2 chiều, vừa nằm lăn trên nệm vừa kể chuyện với Now là nhẹ người liền 🎙️🕯️",
    "Tối rồi, tắt bớt mấy suy nghĩ linh tinh đi bà. Hôm nay bà đã cố gắng nhiều lắm rồi đó 🌆🫂"
  ],
  "latenight": [
    "Đêm xuống là lúc đầu óc hay tự suy diễn nhất luôn đó! Tắt bớt đèn, đắp chăn ấm đi tui canh cho 🌙🕯️",
    "Khuya rồi mà vẫn lướt điện thoại thở dài... Đừng ôm một mình nữa, nhắn Now một tiếng cho nhẹ lòng nha bà 📱🥺",
    "Ban ngày cười nói tỉnh bơ, tới lúc tắt đèn nằm xuống nước mắt mới trào ra đúng hơm? Lại đây tui ôm một cái nè 🫂🖤",
    "Sau 10h đêm đầu óc hay phóng đại nỗi buồn lắm. Khoan vội nhắn tin bốc đồng cho người cũ giờ này nha bà 🛑🌙",
    "Nửa đêm rồi đó bà ơi, đừng coi mấy clip buồn trên mạng nữa kẻo tự làm mình khóc thêm á 😿📱"
  ],
  "witching": [
    "Lại mất ngủ nữa hả bà? 1-3h sáng trằn trọc khó chịu quá thì chọn ca '🌙 Cú Đêm (0h–4h)' Now thức nghe cùng nè 🌙🦉",
    "Đêm khuya thanh vắng dễ thấy tủi thân lắm. Đừng lo, có tui với Now ở đây nghe bà kể mà 🕯️🖤",
    "Giờ này ngoài kia ngủ hết rồi, chỉ còn mấy tâm hồn nhiều chuyện trong lòng mới thức thôi... Tự ôm mình một cái nha bà 🥺🫂",
    "3h sáng mắt vẫn mở thao láo nghĩ chuyện tương lai... Đặt ca Cú Đêm hoặc giữ lịch sáng mai gỡ cho nhẹ rồi ngủ nha 🌌💤",
    "Khuya cỡ này mà còn thức là lòng đang có chuyện khó nói đúng hơm? Ở đây không có ai phán xét bà đâu, cứ thở chậm lại nha 🖤🕯️"
  ]
};

const CAT_SPAM_CLICK_REACTIONS = [
  "Ui trời! Bấm gì mà nhanh như gõ trống vậy bà, tui chóng mặt muốn rớt hai con mắt ra ngoài luôn rồi 😵‍💫🐾",
  "Ê nha! Chọt hoài tui xòe móng cào nhẹ cái màn hình bây giờ đó nha sen 😾⚡",
  "Biết bà cưng tui rồi nhma bấm từ từ thôi, để dành tay kéo xuống đặt lịch với Now đi chứ 😹💖",
  "Nhột quá bà ơi! Chọt trúng cọng râu bắt sóng của tui rồi kìa 🐱📡",
  "Báo công an phường bây giờ nha! Tội danh: nựng mèo quá liều quy định 🚨😹",
  "Bấm nhanh cỡ này chắc lúc nhắn tin cãi nhau với người yêu gõ phím lẹ lắm luôn đúng hơm?! ⌨️🔥",
  "Thôi tui đầu hàng! Tặng bà 100 điểm dễ thương, giờ tha cho cái đầu tròn của tui đi 🏳️😻",
  "Chọt thêm cái nữa là tui đòi thu phí 1 bịch hạt với 3 thanh súp thưởng đó nha 🐟💰",
  "Á á dừng lại! Tế bào não duy nhất của tui đang lắc lư như cục xúc xắc luôn rồi nè 🎲😹",
  "Tui mà biết cắn là bà tới công chuyện với tui rồi đó... hên cho bà là tui hiền 😼🐾"
];

const CAT_RETURN_TAB_REACTIONS = [
  "Hí bà! Đi lướt Facebook, TikTok một vòng xong quay về đây với tui rồi hả? Bắt quả tang nha 👀📱",
  "Bà vừa đi đâu đó? Tui ngồi canh màn hình chờ bà sốt cả ruột, tưởng quên mất nhà Now luôn rồi chứ 🐾😿",
  "Vừa nhảy qua Messenger coi người ta có online không rồi mới quay lại đúng hơm? Khai thật đi 🔍😼",
  "Ngoài kia ồn quá rồi thì quay về góc nhỏ này uống miếng nước, gỡ rối cùng Now nha 🍵✨",
  "Người đẹp quay lại rồi! Tui vẫn ngồi yên đây đợi bà nè 🕯️💖",
  "Ủa đi đâu mới về vậy bà? Tui định đi ngủ mà thấy bà quay lại nên mở mắt tiếp khách liền nè 🐱✨",
  "Mừng bà về lại trạm sạc bình yên! Lướt mạng xã hội nãy giờ có thấy tin gì làm tụt mood không đó? 🔋🌷"
];

const CAT_DRAG_LAND_REACTIONS = [
  "Hạ cánh an toàn! Ngồi góc này rộng rãi thoáng mát, duyệt luôn 🐾✨",
  "Phù~ Chạy một vòng rung leng keng cái chuông vàng luôn á sen! Góc này êm nè 😻🔔",
  "Đặt tui ở đây rồi thì nhớ kéo xuống chọn số phút đặt lịch với Now nha bà 🐾💖",
  "Góc này nhìn rõ hết trơn luôn, bà cứ tự nhiên xem tiếp nha 👀🌟",
  "Đổi góc đứng mới rồi nè, ngồi mãi mép kia cũng mỏi 4 chân lắm chứ bộ 🐾🛋️",
  "Chốt chỗ ngồi mới! Cần tui chỉ mục nào cứ chạm nhẹ đầu tui nha 🧭🐱",
  "Chạy dạo vòng quanh màn hình đuổi đom đóm vui ghê, bà lướt nhẹ tay thôi kẻo tui chạy theo hụt hơi nha 😹✨"
];

const CAT_POOL_EN_CLICK = [
  "See my red collar with the little gold bell? I patrol this page to chase away red flags for NowNow clients 🔔😼",
  "Sleek black fur, bright amber eyes, and a gold bell—tap me for a soft purr, or scroll down to visit my cozy tea room! 🐾💖",
  "Meow~ Right under the chin! That's the sweet spot. Don't forget my tuna treats later! 🐾🐟",
  "I just stared at the wall for 10 minutes... not a ghost, I just forgot what I was doing 👁️👄👁️🐾",
  "Drop the 'I'm totally fine' act, bestie. You might fool everyone else, not this black cat! 🧠✨",
  "Caught you thinking about checking their profile again! Put the phone down, save your peace 🛑😿",
  "No reply IS a reply. Stop making excuses for someone who keeps leaving you hanging 🕯️",
  "Overthinking usually just means you got hurt before and your mind is trying to stay safe. Let's unpack it gently 🧠",
  "Once you stop rushing to find someone, you relax—and that's when the right people actually notice you ✨🌺",
  "No deposit needed here. We talk until your chest feels lighter, then stop the clock ⏳💖",
  "One reading makes us friends for life—free venting anytime you have a rough night 🤝🌙",
  "Shy about live calls? Pick Two-Way Voice Notes in Step 2—stay under your blanket and talk at your own pace 🎙️🛌",
  "Quick tip: being hungry makes every problem feel twice as heavy. Grab a warm snack before spiraling 🍰🐾",
  "Don't stay somewhere draining just because you already spent years there. Better to step out now than lose more time ⏳✂️",
  "Half the pain in a blurry situationship is them giving 10% while your head fills in the other 90% 🎨🌫️",
  "Someone who truly cares won't leave you up at 2 AM guessing where you stand 💡💖",
  "Open the Feedback Hub to read 52 real client chat screenshots and honest notes from people who sat right where you are 📱⭐",
  "Prefer talking face-to-face? Pick Google Meet in Step 2—you'll get a private recording to rewatch later 💻🎧",
  "No real name, birthday, or face photo needed. Just a real human listening and reading with you 🔒✨",
  "You're not broken—you're just tired from holding everything in for too long 🌱"
];

const THREADS_POST_COMMENTARY = {
  "0": [
    "Chuẩn đét luôn bà ơi! Lúc rảnh rỗi vui vẻ ai chả ngọt ngào được, đụng lúc áp lực hay cãi vã mà vẫn giữ được tử tế mới đáng đi đường dài 🛡️💖",
    "Người thật lòng thương bà sẽ tự dọn sạch vùng xám trước khi bà kịp tủi thân, không bao giờ để bà phải đoán già đoán non đâu ✨🐾"
  ],
  "1": [
    "Đọc tới đoạn một người im lặng bỏ mặc, một người cuống lên... thấy nhói ghê ha bà 💔🧊",
    "Lúc vui đi ăn đi chơi hợp nhau dễ òm, đụng chuyện coi có chịu ngồi xuống nói tử tế không mới biết bền hay không 🛑⚡"
  ],
  "2": [
    "Chí mạng luôn! Bà đi tìm người yêu chứ có mở trung tâm cải tạo nhân phẩm đâu mà ôm tiềm năng về nuôi 😹🚫",
    "Yêu con người thật trước mắt thôi bà ơi, đừng đầu tư vô lời hứa 'sau này anh sẽ đổi' nữa nha 💸🛑"
  ],
  "3": [
    "Tay còn đang ôm chặt đồ hết hạn thì vũ trụ muốn ship quà xịn tới cũng hết chỗ đặt đó bà ơi 📦✨",
    "Đôi khi chia tay không phải mất đi một người, mà là dọn lại không gian cho phiên bản rực rỡ hơn của chính bà tỏa sáng đó 🌙💛"
  ],
  "4": [
    "Thấm câu này xỉu! Người tử tế thật sự chẳng bao giờ dìm người khác xuống để chứng tỏ mình đúng 🌿✨",
    "Ở cạnh ai mà mình không phải gồng lên cho giống cái khuôn của họ mới gọi là an toàn á bà 🛋️💖"
  ],
  "5": [
    "Thôi đừng lấy bản thân tỉnh táo bây giờ đi mắng cái đứa khờ dại hồi xưa nữa bà, tội nó lắm 🥺🫂",
    "Cầm đáp án trên tay rồi quay lại trách sao hồi đó không làm bài tốt hơn... nghe mà thấy thương mình ghê 😞💖"
  ],
  "6": [
    "Chuẩn không cần chỉnh! Cứ chăm cho mình thơm tho rạng rỡ trước đi rồi bướm tự bay tới à 🌺🦋",
    "Hết coi chuyện có bồ là KPI cái tự nhiên thần thái bà sang hẳn lên liền luôn đó 👑💅"
  ],
  "7": [
    "Lịch sự là cho tất cả mọi người, còn ngoại lệ là chỉ dành cho bà thôi — trộn hai cái đó vô là toang liền 🚩⚖️",
    "Chưa cần người thứ ba chen vô, chỉ cần đối phương không biết giữ ranh giới là tự làm rẻ mối quan hệ rồi 🧊"
  ],
  "8": [
    "Hèn gì mấy hôm tụt mood tự dưng thèm trà sữa với bánh ngọt điên đảo... hóa ra tại mấy con vi khuẩn trong bụng xúi 🍰😹",
    "Buồn quá cứ ăn tô gì nóng nóng cho ấm bụng trước nha bà, đỡ bị tụi vi khuẩn đường ruột dắt mũi 🍲🐾"
  ],
  "9": [
    "Đi mãi đúng 1 cung đường cũ thì thuật toán vũ trụ tưởng bà đủ người rồi nó khỏi đề xuất thêm đó 🛵😹",
    "Cuối tuần thử ngồi quán cafe lạ hoặc đi đường vòng xíu coi, biết đâu thuật toán lại đẩy duyên mới tới ☕✨"
  ],
  "10": [
    "Nghe khoa học ghê ha bà! Khi bà thật sự tin mình xứng đáng, tự nhiên mắt bà cũng chỉ quét trúng cơ hội ngon thôi 🧠✨",
    "Không phải vũ trụ ship hàng không công đâu, là cái niềm tin của bà nó âm thầm cày cuốc mỗi ngày đó 🚀🐾"
  ],
  "11": [
    "Vừa thèm được thương mà vừa dựng hàng rào cao ba mét... đọc mà thấy bóng dáng mình trong đó đúng hơm bà 🥺🦔",
    "Bà không có ế đâu, tại lòng bà đặt chế độ bảo vệ cao quá để không ai làm đau thêm lần nữa thôi 🛡️💖"
  ],
  "12": [
    "Bí quyết biết mình hợp nghề nào: coi cái nào chán muốn xỉu mà bà vẫn chịu lì đòn làm tiếp được á 🔨🔥",
    "Ngồi trong phòng đoán hoài không ra đâu, cứ thử va đập vài phát là lộ ngay điểm mạnh liền 💪🐾"
  ],
  "13": [
    "Cắm 220V vô bóng 110V nổ bùm liền! Đôi khi bị cản lại là trời đang phanh gấp cho bà kịp nâng cấp bản thân á ⚡🛡️",
    "Chuyện gì chưa tới liền khoan vội buồn, biết đâu là phước lớn đang đợi bà vững tay hơn mới giao 🕯️🌟"
  ],
  "14": [
    "Trời ơi tui nghe xong muốn thành mèo Plasma phát sáng ban đêm luôn á bà! Vũ trụ rộng ghê ha 🌌😹",
    "Đọc mấy góc nhìn giao thoa khoa học với tâm linh kiểu này cuốn xỉu, mở mang đầu óc ghê ✨🔭"
  ],
  "15": [
    "Thời điểm chín muồi = bên trong đã sẵn sàng + bên ngoài chịu bước ra khỏi phòng đó bà ơi 📡🌸",
    "Trùm chăn ở lì trong nhà đợi duyên tự gõ cửa thì hơi khó cho anh shipper vũ trụ nha 🏹😹"
  ],
  "16": [
    "Cực thích câu này! Ngồi im chờ người khác tự hiểu giá trị của mình thì đợi tới mùa quýt luôn bà ơi 💼🔥",
    "Muốn lương cao hay muốn được tôn trọng đều phải biết tự định giá và deal thẳng với cuộc đời nha 👑⚡"
  ],
  "17": [
    "Đúng chuẩn! Hàng đại trà mới sợ ế chứ phiên bản giới hạn như bà chỉ đợi đúng nhà đầu tư gu mặn thôi 😹💎",
    "Cổ phiếu độc lạ có biên độ dao động hơi cao xíu nhưng ai đủ bản lĩnh nắm là lời đậm luôn 📈✨"
  ],
  "18": [
    "Tới tầng 3 mổ xẻ suy nghĩ tới mức muốn tiền đình luôn... đúng bệnh chung của team suy nghĩ nhiều 😵‍💫🌀",
    "Thấy đầu bắt đầu chạy qua tầng 3 thì phanh gấp, hít sâu 3 cái rồi nhắn Now gỡ chung cho lẹ nha 🧘‍♀️✨"
  ],
  "19": [
    "Thấy mình lơ lửng không phải vì vô cảm đâu, là lòng bà mệt quá nên tự sập cầu dao bảo vệ đó 🥺🔋",
    "Đừng tự trách mình lạnh nhạt nha bà, cho tâm hồn nghỉ phép vài hôm đi rồi nó ấm lại à 🕊️💖"
  ],
  "20": [
    "Ưng cái bụng thiệt sự! Ở trọ nhỏ chỉ là điểm xuất phát, bà vẫn hoàn toàn có quyền tự thương mình như công chúa 👑🌷",
    "Sống tử tế, gọn gàng và biết chăm bản thân thì ở đâu cũng toát ra cái khí chất sang hết á ✨💎"
  ]
};

const CAT_GOSSIP_STORIES = [
  "Kể bà nghe chuyện vui: bữa trước có bà khách vừa khóc vừa xem bài, nghe Now nói trúng phóc quá tự dưng bật cười sặc nước luôn 😹🥤",
  "Hồi sáng tui lén gặm góc bộ bài mới của Now bị phạt úp mặt vào tường 15 phút, quê xệ luôn á 😿📦",
  "Now trên mạng viết bài điềm tĩnh sắc bén vậy thôi chứ ở nhà nựng tui toàn nói giọng em bé sến rện à 😹🍼",
  "Hôm qua có bà khách xem xong nhẹ lòng quá gửi tặng tui hẳn 2 hộp súp cá hồi, ăn no căng bụng 🐟✨",
  "Nghe đồn ai chạm vô người tui 7 lần hôm nay là tuần này có tin vui bất ngờ đó nha, thử coi 🐾🔮",
  "Khách nhà Now đa phần bên ngoài nhìn mạnh mẽ, tự lo hết mọi thứ, chỉ tới lúc ngồi đây mới chịu thả lỏng kể hết lòng mình 🥺🫂",
  "Hôm nọ có anh kia vào hỏi người yêu cũ có quay lại không, bài khuyên tập trung làm ăn đi, ảnh nghe theo giờ lên chức luôn rồi 💼🚀",
  "Ở trọ nhỏ hay xuất phát điểm bình thường cũng chẳng sao hết, bà vẫn có quyền tự chăm sóc mình thật tử tế nha 👑🌷",
  "Đâu có ai mới ra đời đã biết liền mình hợp nghề gì đâu bà. Cứ làm, cứ va vấp một hồi mới biết mình lì đòn với việc nào nhất 💪🔥",
  "Việc nào mà sáng nào ngủ dậy bà cũng thấy ngán ngẩm, vắt kiệt sức thì lương cao mấy cũng nên tính đường lui dần nha 🏥💼"
];

window.NOWNOW_CAT_V3_DATA = {
  POOL_ROYAL_COMEDY: CAT_POOL_CUTE_SASSY,
  POOL_LOVE_ROAST: CAT_POOL_LOVE_DECODE,
  POOL_CBT_JUNG_WITTY: CAT_POOL_CBT_JUNG,
  POOL_GOSSIP_AND_LIFE: [
  "Kể bà nghe chuyện vui: bữa trước có bà khách vừa khóc vừa xem bài, nghe Now nói trúng phóc quá tự dưng bật cười sặc nước luôn 😹🥤",
  "Hồi sáng tui lén gặm góc bộ bài mới của Now bị phạt úp mặt vào tường 15 phút, quê xệ luôn á 😿📦",
  "Now trên mạng viết bài điềm tĩnh sắc bén vậy thôi chứ ở nhà nựng tui toàn nói giọng em bé sến rện à 😹🍼",
  "Hôm qua có bà khách xem xong nhẹ lòng quá gửi tặng tui hẳn 2 hộp súp cá hồi, ăn no căng bụng 🐟✨",
  "Nghe đồn ai chạm vô người tui 7 lần hôm nay là tuần này có tin vui bất ngờ đó nha, thử coi 🐾🔮",
  "Khách nhà Now đa phần bên ngoài nhìn mạnh mẽ, tự lo hết mọi thứ, chỉ tới lúc ngồi đây mới chịu thả lỏng kể hết lòng mình 🥺🫂",
  "Hôm nọ có anh kia vào hỏi người yêu cũ có quay lại không, bài khuyên tập trung làm ăn đi, ảnh nghe theo giờ lên chức luôn rồi 💼🚀",
  "Ở trọ nhỏ hay xuất phát điểm bình thường cũng chẳng sao hết, bà vẫn có quyền tự chăm sóc mình thật tử tế nha 👑🌷",
  "Đâu có ai mới ra đời đã biết liền mình hợp nghề gì đâu bà. Cứ làm, cứ va vấp một hồi mới biết mình lì đòn với việc nào nhất 💪🔥",
  "Việc nào mà sáng nào ngủ dậy bà cũng thấy ngán ngẩm, vắt kiệt sức thì lương cao mấy cũng nên tính đường lui dần nha 🏥💼",
  "Tuổi đôi mươi thấy chênh vênh là chuyện bình thường lắm bà. Có lúc mù mờ vậy mới chịu dừng lại xem mình thật sự muốn đi đâu 🧭🌫️",
  "Bà hay tự áp lực là tại lấy cảnh hậu trường lộn xộn của mình đi so với mấy tấm hình đẹp nhất người ta đăng lên mạng đó 📱🎭",
  "Đợi tới lúc 'sẵn sàng 100%' chắc đợi tới già luôn bà ơi. Cứ bắt tay vô làm trước đi, làm tới đâu tự tin mọc ra tới đó 🛠️🌟",
  "Chỗ làm nào suốt ngày nói xấu, dìm nhau thì bà cứ âm thầm học thêm kỹ năng rồi kiếm bến đỗ khác tử tế hơn nha 🦅💼",
  "Muốn lương cao hay muốn được tôn trọng đều phải biết tự nâng giá trị và đàm phán với cuộc đời nha bà, ngồi im chờ là lỗ á 📈⚡",
  "Mấy ca đặt khung Cú Đêm (0h - 4h) lúc đầu khóc sướt mướt, sáng hôm sau toàn nhắn khoe ngủ một giấc tới trưa ngon lành luôn 🌙✨",
  "Chăm sức khỏe, học thêm thứ mình thích với giữ đầu óc nhẹ nhàng là mấy khoản đầu tư không bao giờ lỗ vốn nha bà 🌿💖",
  "Hồi trước có bà khách vô chỉ định xem 15 phút cho biết, xong hợp cạ quá hai đứa ngồi gỡ tới tận 2 tiếng cười muốn xỉu luôn 😹⏳"
],
  POOL_GUIDE_BOOKING: CAT_POOL_GUIDE_BOOKING,
  EN_TAROT_MINI: [
  "🎴 <b>New Beginning:</b> Don't let old fears hold you back. Take one small step into something new 🌱✨",
  "🎴 <b>Inner Power:</b> You already have what it takes. Stop second-guessing yourself and start 🪄🔥",
  "🎴 <b>Quiet Intuition:</b> Deep down you already know the answer. Trust that first quiet gut feeling 🌙🔮",
  "🎴 <b>Self-Nurturing:</b> Pull your energy back and take care of yourself first. Good things follow when you feel whole 👑🌷",
  "🎴 <b>Clear Boundaries:</b> Being kind doesn't mean letting people walk over you. Time to set clearer limits 🛡️⚡",
  "🎴 <b>True Alignment:</b> Don't choose out of loneliness. Choose what actually brings you peace 💞⚖️",
  "🎴 <b>Moving Forward:</b> Once you decide your path, keep going—looking back only slows you down 🐎🌟",
  "🎴 <b>Gentle Strength:</b> Real strength isn't pretending you're fine; it's being honest when you're hurting 🦁💖",
  "🎴 <b>Quiet Pause:</b> Tune out the noise for a bit. A calm honest talk will clear the fog 🏮🌌",
  "🎴 <b>Turning Tide:</b> This stuck chapter is wrapping up. Change one small daily habit to shake things up 🎡✨",
  "🎴 <b>Clear Truth:</b> The truth stings at first, but it beats staying in an illusion. Clearer days are ahead ⚡🏰",
  "🎴 <b>Fresh Warmth:</b> Your emotional cup is about to be refilled with genuine calm and clarity 💧💖"
],
  EN_GOSSIP: [
  "🤫 <b>Behind the scenes:</b> Now looks super calm online, then baby-talks me in the cheesiest voice at home 😹🍼",
  "🤫 <b>Behind the scenes:</b> A client felt so relieved after a late-night reading they sent me 2 boxes of salmon treats 🐟✨",
  "🤫 <b>Behind the scenes:</b> Rumor has it tapping me 7 times brings a nice surprise text this week 🐾🔮",
  "🤫 <b>Behind the scenes:</b> Changing up your usual routine—even trying a new café—often brings unexpected luck 🧭✨"
],
  CAT_POOL_INDOOR_HOME: [
  "Vô tới phòng trà bên bếp lửa là tui cuộn tròn nằm sưởi cho êm, lúc nào ra ngoài dạo web mới chạy tung tăng đuổi đom đóm nha 🔥🐾",
  "Ngủ cuộn tròn thổi bong bóng mũi zZz bên bếp lửa ấm quá trời luôn bà ơi 😴🫧",
  "Lâu lâu tui ngồi xoa má rửa mặt cho đẹp trai để lát ra ngoài vườn còn tiếp khách nhà Now nè 🐾✨",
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
  "Hôm qua tui lén nhảy lên bàn giẫm trúng lá Tòa Tháp lúc Now đang trải bài, làm Now hết hồn tưởng điềm gì, ai dè tui đi đòi pate 🐾🃏",
  "Now có tật hễ khách kể chuyện buồn là ngồi thở dài theo, xong quay qua ôm tui siết chặt cứng như gối ôm luôn 🫂😹",
  "Cứ mỗi lần có khách xem xong nhẹ lòng là tui lại được thưởng 1 thanh súp cá hồi. Nên bà đặt lịch là tui cũng vui lây đó nha 🐟✨",
  "2 giờ sáng tui đang ngủ ngon bên bếp lửa mà nghe Now bật đèn trải bài ca Cú Đêm là tui cũng mở mắt ngồi hóng theo luôn 🦉👀",
  "Nãy tui với Now vừa tranh nhau chỗ nằm trên bàn: tui đòi nằm đè lên sổ ghi chép, kết quả tui thắng, nằm chễm chệ giữa bàn luôn 😼👑",
  "Mỗi lần Now ngồi viết bài Threads, tui hay nằm bên bếp lửa ngáp một cái rõ to để nhắc tới giờ khui pate tối rồi ⏰🥫",
  "Now hay gọi tui là trợ lý cấp cao, nghe oai ghê chứ việc chính của tui là nằm sưởi ấm cái thảm nhung với canh giờ ăn hạt thôi 🎓🐾",
  "Có bữa đọc feedback khách khen dễ thương quá, Now ngồi cười tủm tỉm một mình suốt cả chiều làm tui tưởng trúng số luôn á 🥰📱",
  "Hễ trời trở gió se lạnh là Now lại nhóm bếp lửa này lên, pha ly trà ấm rồi hai cô trò ngồi nghe nhạc chill tới khuya 🔥🍵",
  "Now dặn tui tiếp khách phải giữ dáng mèo đen huyền bí. Huyền bí được đúng 3 phút là tui dụi đầu rung chuông đòi gãi cằm liền 🙃😻",
  "Có hôm Now mải tư vấn quên giờ cho tui ăn tối, tui ngồi sát bếp lửa nhìn chằm chằm vô lưng... 5 phút sau có pate liền 😹",
  "Tui với Now chia việc rõ ràng: Now lo gỡ rối tâm lý, còn tui lo phần vô tri với hút sạch chuyện buồn cho khách ghé thăm 🤝✨",
  "Meo~ Lướt tới cuối trang rồi thì ghé vô căn nhà gỗ này nghỉ chân xíu đi bà, ngoài kia gió lạnh lắm 🔥🏠",
  "Thấy cái lò sưởi góc trái cháy ấm hơm? Nằm duỗi 4 cái chân bên ánh lửa vầy bao nhiêu mệt mỏi tan hết trơn 🛋️🔥",
  "Mấy đốm đom đóm vàng trong phòng trà đang bay lấp lánh kìa! Gửi hết bình an với sự sáng suốt tới cho bà nha ✨🕯️",
  "Nhìn qua khung cửa sổ vòm giữa phòng kìa bà... Trăng khuyết treo giữa trời đêm, lòng bà hôm nay đã nhẹ đi phần nào chưa? 🌙💖",
  "Chưa vội đặt lịch thì kéo xuống Tạp Chí Threads đọc vài góc nhìn tâm lý của Now chơi nha, nhiều bài thấm lắm 🌷📱",
  "Phòng trà gỗ trầm ấm của NowNow Tarot lúc nào cũng giữ sẵn ánh nến với bếp lửa góc trái đợi mấy tâm hồn nhiều tâm sự ghé về 🏡🕯️"
],
  EN_CAT_INDOOR_HOME: [
  "Back home by the left fireplace, I curl up on the crimson rug into a cozy little black furball blowing sleep bubbles 😴🫧",
  "Meow~ See that girl sitting by the arched window? That's Now, quietly watching the moon after a deep reading 🌙🪑",
  "Little secret: online Now is sharp and calm, at home she baby-talks me by the fireplace in the cheesiest voice ever 😹🍼",
  "Yesterday I stepped right onto a card while Now was shuffling—she thought it was a cosmic sign, I just wanted salmon treats 🐾🃏",
  "Whenever a late-night reading ends and the client feels lighter, I get a tuna treat. So booking literally feeds this cat 🐟✨",
  "Now tells me to look mysterious for guests... which lasts about 3 minutes before I nudge your hand asking for chin scratches 🙃😻",
  "At 2 AM, Now often sits by that moonlit window listening to Night Owl voice notes while I keep her feet warm 🦉🕯️",
  "Come warm up by the fireplace on the left! Look at the golden fireflies drifting across the tea room—sending calm your way ✨🔥",
  "Look at the crescent moon shining through the window... Has your heart started feeling a bit lighter tonight? 🌙💖",
  "Not ready to book yet? Scroll down to browse NowNow's Threads journal essays anytime 🌷📱"
]
};