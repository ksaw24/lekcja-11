$(document).ready(function () {


    $("#addItem").click(function () {
        let text = $("#itemInput").val();

        if (text.trim() === "") return;

        $("#shoppingList").append(`<li>${text}</li>`);
        $("#itemInput").val("");
    });


    $("#removeLast").click(function () {
        $("#shoppingList li").last().remove();
    });


    $(document).on("click", "#shoppingList li", function () {
        let currentText = $(this).text();
        let input = $("<input type='text'>").val(currentText);

        $(this).html(input);

        input.focus();


        input.blur(() => {
            let newText = input.val();
            $(this).text(newText);
        });
    });

    $("#addStart").click(function () {
        $("#shoppingList").prepend("<li>Nowy produkt (początek)</li>");
    });

    $("#addEnd").click(function () {
        $("#shoppingList").append("<li>Nowy produkt (koniec)</li>");
    });

    $("#clearList").click(function () {
        $("#shoppingList").empty();
    });

    $("#addSamples").click(function () {
        $("#shoppingList").append("<li>Chleb</li>", "<li>Mleko</li>", "<li>Masło</li>");
    });


    $("#colorItems").click(function () {
        $("#shoppingList li").each(function (index) {
            if (index % 2 === 0) $(this).toggleClass("colored");
        });
    });


    $("#sortList").click(function () {
        let items = $("#shoppingList li").get();

        items.sort(function (a, b) {
            return $(a).text().localeCompare($(b).text());
        });

        $("#shoppingList").empty().append(items);
    });

    $("#search").on("keyup", function () {
        let value = $(this).val().toLowerCase();

        $("#shoppingList li").filter(function () {
            $(this).toggle($(this).text().toLowerCase().includes(value));
        });
    });


    $("#shoppingList").sortable();


    $("#animateBox").click(function () {
        $("#box").animate({
            left: "300px",
            width: "200px",
            height: "200px",
            opacity: 0.5
        }, 1000).animate({
            left: "0px",
            width: "100px",
            height: "100px",
            opacity: 1
        }, 1000);
    });

});
