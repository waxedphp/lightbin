
;(function ( $, window, document, undefined ) {

    var pluginName = 'lightbin',
        _search = '.waxed-lightbin',
        _api = [],
        _elements = {},
        defaults = {
            propertyName: "value"
        },
        theHandler = null,
        inited = false
        ;

    function Instance(pluggable,element,dd){
      var that = this;
      this.pluggable = pluggable;
      this.element = element;
      this.o = element;
      this.t = pluginName;
      this.dd = dd;
      this.name = '';
      this.cfg = {
      };
      this.slides = [];
      this.currentSlide = 0;

      this.invalidate = function(RECORD){

      },

      this.setRecord = function(RECORD){
        if (typeof that.dd.name == 'undefined') return;
        var rec = that.pluggable.getvar(that.dd.name, RECORD);
        if (typeof rec != 'object') { return; };
        if (typeof rec.images == 'object') {
          this.setImages(rec.images);
        };

      },

      this.setImages = function(r) {
        this.slides = [];
        for (var i=0; i<r.length; i++) {
          if (typeof r[i].image == 'string') {
            var o = {
              'image': r[i].image,
              'title': ''
            };
            if (typeof r[i].title == 'string') {
              o.title = r[i].title;
            };
            this.slides.push(o);
          }
        }

      },

      this.build = function() {
        _elements.a = $('<div class="lightbin" ></div>').appendTo($('body'));;
        _elements.b = $('<div class="lightbin-inner"></div>').appendTo(_elements.a);
        _elements.c = $('<button class="lightbin-close" >✕</button>').appendTo(_elements.b);;
        _elements.d = $('<button class="lightbin-nav lightbin-prev" >‹</button>').appendTo(_elements.b);;
        _elements.e = $('<button class="lightbin-nav lightbin-next" >›</button>').appendTo(_elements.b);;
        _elements.f = $('<div class="lightbin-img" ></div>').appendTo(_elements.b);;
        _elements.ff = $('<img class="responsive" >').appendTo(_elements.f);;
        _elements.g = $('<p class="lightbin-caption" ></p>').appendTo(_elements.b);;
        //console.log('LIGHTBIN', _elements);
        $(_elements.c).on('click', function(){
          $(_elements.a).removeClass('active');
          document.body.style.overflow = '';
        });
        $(_elements.ff).swipe( {
          //Generic swipe handler for all directions
          swipe:function(event, direction, distance, duration, fingerCount, fingerData) {
            //console.log("You swiped " + direction );
            if (theHandler)
            switch(direction) {
              case 'left': theHandler.prev(event);break;
              case 'right': theHandler.next(event);break;
            }
            //console.log("INDEX " + that.index );
          }
        });
        $(_elements.ff).click(function (e){

            var elm = $(this);
            var xPos = e.pageX - elm.offset().left;
            var six = elm.width() / 4;
            var seven = six * 3;

            if((six) >= xPos){
                if (theHandler)theHandler.prev(e);
            } else if((seven) <= xPos) {
                if (theHandler)theHandler.next(e);
            }

        });
        return;
      },

      this.shiftLightbox = function(dir) {
        this.currentSlide = (this.currentSlide + dir + this.slides.length) % this.slides.length;
        this.renderSlide();
      },

      this.renderSlide = function() {
        if (this.slides.length<1) return;
        var currentSlideN = this.currentSlide+1;
        var slidesLength = this.slides.length;
        if (slidesLength<currentSlideN) return;
        const s = this.slides[this.currentSlide];
        //_elements.f.textContent = s.image;
        $(_elements.ff).attr("src", s.image);
        var title = currentSlideN +' / '+ slidesLength;
        if (s.title) title += '  —  '+s.title;
        $(_elements.g).text(title);
      },

      this.prev = function(ev) {
        ev.stopPropagation();
        this.shiftLightbox(-1);

      },

      this.next = function(ev) {
        ev.stopPropagation();
        this.shiftLightbox(+1);

      },

      this.show = function(n) {
        this.currentSlide = n;
        $(_elements.a).addClass('active');
        $(_elements.d).off().on('click', function(ev){
          that.prev(ev);
        });
        $(_elements.e).off().on('click', function(ev){
          that.next(ev);
        });
        theHandler = that;
        this.renderSlide();
        document.body.style.overflow = 'hidden';
      },

      this.hide = function() {
        $(_elements.a).removeClass('active');
        document.body.style.overflow = '';
        theHandler = null;
      },

      this.free = function() {

      },

      this.init=function() {

        if (!inited) this.build();

        $(that.element).on('click', function() {
          var n = $(that.element).data('offset');
          if (typeof n !== 'number') n = 0;
          that.show(n);
        });





        inited = true;
      },
      this._init_();
    }

    $.waxxx(pluginName, _search, Instance, _api);


})( jQuery, window, document );
/*--*/
//# sourceURL: /js/jam/boilerplate/plugin.js
