import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1 } from '../figures/Figures';

export default function WordsAndLanguages() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">オートマトン理論は、計算の最も単純なモデルから出発して、より強いモデルへと段階的に進む理論です。計算機が扱うデータは、有限個の記号を並べた列です。入力も出力も、そのような列として表せます。そこで、記号の列を「語」、ある性質をもつ語の集まりを「言語」と呼び、「この語はこの性質をもつか」という判定問題を、言語に属するかどうかの問題として厳密に扱います。</p>

            <p className="leading-relaxed">この節では、語と言語の数学的な定義を与えます。語をつなぐ操作は、数の足し算と同じ型の構造（モノイド）をつくるので、その定義と、語の集合からの写像が一意に延びるという基本的な性質を調べます。そのうえで、言語に対する演算（連接、冪、クリーネ閉包）を整え、最後に、言語は非可算個あるのに、有限の記述で表せる言語は可算個しかないことを確かめます。この節の記号は、以降のすべての章で使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">語と連接</h2>

            <p className="leading-relaxed">まず、記号の集まりを 1 つ固定します。これを文字の集合として、文字を並べたものを語と呼びます。語と語をつなぐ操作が、本節の主役です。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (アルファベット・語・連接)">
                <p>空でない有限集合 <InlineMath math="\Sigma" /> を<b>アルファベット（alphabet）</b>といい、その元を<b>文字（symbol, letter）</b>という。<InlineMath math="\Sigma" /> の文字を有限個、重複を許して並べた列</p>
                <BlockMath math="w = a_1 a_2 \cdots a_n \qquad (a_i \in \Sigma,\ n \ge 0)" />
                <p>を <InlineMath math="\Sigma" /> 上の<b>語（word）</b>または<b>文字列（string）</b>といい、<InlineMath math="n" /> を<b>長さ（length）</b>として <InlineMath math="|w| = n" /> と書く。長さ <InlineMath math="0" /> の語を<b>空語（empty word）</b>といい、<InlineMath math="\varepsilon" /> で表す（<InlineMath math="\lambda" /> とも書かれる）。語 <InlineMath math="u = a_1 \cdots a_m" /> と <InlineMath math="v = b_1 \cdots b_n" /> に対し、<InlineMath math="u" /> の後ろに <InlineMath math="v" /> を続けた語</p>
                <BlockMath math="uv = a_1 \cdots a_m b_1 \cdots b_n" />
                <p>を <InlineMath math="u" /> と <InlineMath math="v" /> の<b>連接（れんせつ、concatenation）</b>という。長さ <InlineMath math="n" /> の語全体を <InlineMath math="\Sigma^n" />、語全体を <InlineMath math="\Sigma^*" />、空語を除いた語全体を <InlineMath math="\Sigma^+" /> と書く。すなわち次が成り立つ。</p>
                <BlockMath math="\Sigma^* = \bigcup_{n \ge 0} \Sigma^n, \qquad \Sigma^+ = \Sigma^* \setminus \{\varepsilon\}" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (2 文字のアルファベット上の語)">
                <p><InlineMath math="\Sigma = \{0, 1\}" /> とする。長さが小さい語は次のとおりである。</p>
                <BlockMath math="\begin{aligned} \Sigma^0 &= \{\varepsilon\}, \qquad \Sigma^1 = \{0, 1\}, \\ \Sigma^2 &= \{00, 01, 10, 11\} \end{aligned}" />
                <p className="mt-2">長さ <InlineMath math="n" /> の語は、<InlineMath math="n" /> か所の各位置に <InlineMath math="2" /> 通りの文字を置くので、<InlineMath math="|\Sigma^n| = 2^n" /> である。連接の例として <InlineMath math="01 \cdot 10 = 0110" /> であり、長さは <InlineMath math="|0110| = 4 = |01| + |10|" /> となる。また、空語との連接は何も変えない。<InlineMath math="\varepsilon \cdot 101 = 101 \cdot \varepsilon = 101" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例で見たように、連接では長さが足され、空語は何も変えません。これらの性質は、語を文字の列として見れば、位置を比べるだけで確かめられます。簡約律は、連接の「逆」をとれる範囲を教えてくれます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (連接の基本性質)">
                <p>語 <InlineMath math="u, v, w \in \Sigma^*" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="(uv)w = u(vw)" /> である（結合律）。</p>
                <p>(2) <InlineMath math="\varepsilon w = w\varepsilon = w" /> である。</p>
                <p>(3) <InlineMath math="|uv| = |u| + |v|" /> である。</p>
                <p>(4) <InlineMath math="uw = vw" /> ならば <InlineMath math="u = v" /> であり、<InlineMath math="wu = wv" /> ならば <InlineMath math="u = v" /> である（簡約律）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="(uv)w" /> も <InlineMath math="u(vw)" /> も、<InlineMath math="u" />、<InlineMath math="v" />、<InlineMath math="w" /> の文字の列を、この順につないだ 1 つの列である。よって等しい。</p>
                <p className="mt-2">(2) 長さ <InlineMath math="0" /> の列を前後に付けても、文字の列は変わらない。</p>
                <p className="mt-2">(3) <InlineMath math="uv" /> の文字は、<InlineMath math="u" /> の文字と <InlineMath math="v" /> の文字を合わせたものである。</p>
                <p className="mt-2">(4) <InlineMath math="uw = vw" /> とする。(3) より <InlineMath math="|u| + |w| = |v| + |w|" /> なので <InlineMath math="|u| = |v|" /> である。<InlineMath math="u" /> は <InlineMath math="uw" /> の最初の <InlineMath math="|u|" /> 文字であり、<InlineMath math="v" /> は <InlineMath math="vw" /> の最初の <InlineMath math="|v|" /> 文字である。<InlineMath math="uw = vw" /> かつ <InlineMath math="|u| = |v|" /> なので、両者は同じ文字の列であり、<InlineMath math="u = v" /> となる。<InlineMath math="wu = wv" /> の場合は、最初の <InlineMath math="|w|" /> 文字を取り除いて同じ議論をする。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一方で、連接は一般に交換できません。「<InlineMath math="ab" /> と <InlineMath math="ba" />」のように、文字の順序が意味をもつのが、語と集合や数との違いです。</p>

            <ContentBox type="example" title="Example 1.1-2 (非可換性と簡約律)">
                <p><InlineMath math="a \cdot b = ab" /> であり <InlineMath math="b \cdot a = ba" /> である。最初の文字が異なるので <InlineMath math="ab \neq ba" /> であり、連接は可換でない。ただし、可換になる語もある。<InlineMath math="u = aa" />、<InlineMath math="v = a" /> では <InlineMath math="uv = vu = aaa" /> である。</p>
                <p className="mt-2">簡約律の使い方として、<InlineMath math="x \cdot 01 = 0101" /> を考える。両辺の長さから <InlineMath math="|x| = 4 - 2 = 2" /> であり、<InlineMath math="x" /> は <InlineMath math="0101" /> の最初の <InlineMath math="2" /> 文字なので <InlineMath math="x = 01" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">語の一部分を指す言葉も、まとめて定義しておきます。「連続した部分」である部分語と、飛び飛びに取り出した部分列は別のものなので、注意してください。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (接頭辞・接尾辞・部分語・反転)">
                <p>語 <InlineMath math="w" /> について、<InlineMath math="w = uv" /> となる語 <InlineMath math="u, v" /> が存在するとき、<InlineMath math="u" /> を <InlineMath math="w" /> の<b>接頭辞（せっとうじ、prefix）</b>、<InlineMath math="v" /> を<b>接尾辞（せつびじ、suffix）</b>という。<InlineMath math="w = xuy" /> となる語 <InlineMath math="x, y" /> が存在するとき、<InlineMath math="u" /> を <InlineMath math="w" /> の<b>部分語（factor, substring）</b>という。語 <InlineMath math="w = a_1 a_2 \cdots a_n" /> に対し、文字を逆順に並べた語</p>
                <BlockMath math="w^R = a_n \cdots a_2 a_1" />
                <p>を <InlineMath math="w" /> の<b>反転（reversal）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (abca の接頭辞・接尾辞・部分語)">
                <p><InlineMath math="w = abca" /> とする。接頭辞は <InlineMath math="\varepsilon, a, ab, abc, abca" /> の <InlineMath math="5" /> 個、接尾辞は <InlineMath math="\varepsilon, a, ca, bca, abca" /> の <InlineMath math="5" /> 個である。部分語は、長さ <InlineMath math="0" /> から順に、<InlineMath math="\varepsilon" />、<InlineMath math="a, b, c" />、<InlineMath math="ab, bc, ca" />、<InlineMath math="abc, bca" />、<InlineMath math="abca" /> の <InlineMath math="10" /> 個である。反転は <InlineMath math="w^R = acba" /> である。</p>
                <p className="mt-2"><InlineMath math="ac" /> は <InlineMath math="w" /> の 1 文字目と 4 文字目を取り出した列だが、<InlineMath math="w" /> の中で連続して現れないので、部分語ではない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モノイドと自由モノイド</h2>

            <p className="leading-relaxed">Proposition 1.1-1 (1) と (2) は、自然数の足し算で「<InlineMath math="(x + y) + z = x + (y + z)" />」と「<InlineMath math="0 + x = x" />」が成り立つことと同じ形をしています。ほかの場面にも同じ構造が現れるので、この 2 つの性質だけを取り出して名前を付けます。第 6 章では、この構造が正規言語の代数的な特徴づけの主役になります。</p>

            <ContentBox type="definition" title="Definition 1.1-3 (モノイド)">
                <p>集合 <InlineMath math="M" />、<InlineMath math="M" /> 上の二項演算 <InlineMath math="\cdot" />、および元 <InlineMath math="1 \in M" /> の組 <InlineMath math="(M, \cdot, 1)" /> が、任意の <InlineMath math="x, y, z \in M" /> に対して</p>
                <BlockMath math="(xy)z = x(yz), \qquad 1x = x1 = x" />
                <p>が成り立つとき、<b>モノイド（monoid）</b>という。<InlineMath math="1" /> を<b>単位元（identity element）</b>という。さらに任意の <InlineMath math="x, y \in M" /> に対して</p>
                <BlockMath math="xy = yx" />
                <p>が成り立つとき、<b>可換モノイド</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4 (モノイドの例と、そうでない例)">
                <p>(1) Proposition 1.1-1 (1)(2) より、<InlineMath math="(\Sigma^*, \text{連接}, \varepsilon)" /> はモノイドである。Example 1.1-2 のとおり、<InlineMath math="|\Sigma| \ge 2" /> のとき可換でない。</p>
                <p className="mt-2">(2) <InlineMath math="(\mathbb{N}, +, 0)" /> と <InlineMath math="(\mathbb{N}, \times, 1)" /> は可換モノイドである。ここで <InlineMath math="\mathbb{N} = \{0, 1, 2, \ldots\}" /> とする。</p>
                <p className="mt-2">(3) 集合 <InlineMath math="X" /> からそれ自身への写像全体は、写像の合成を演算、恒等写像を単位元としてモノイドになる。<InlineMath math="|X| \ge 2" /> のとき可換でない。</p>
                <p className="mt-2">(4) 整数の引き算 <InlineMath math="(\mathbb{Z}, -)" /> は結合律をみたさない。実際 <InlineMath math="(3 - 2) - 1 = 0" /> だが <InlineMath math="3 - (2 - 1) = 2" /> であり、モノイドではない。</p>
            </ContentBox>

            <p className="leading-relaxed">モノイドの間で、演算と単位元を保つ写像を考えます。これは、「語の長さ」のような、言語の理論で何度も現れる写像を捉える枠組みです。</p>

            <ContentBox type="definition" title="Definition 1.1-4 (モノイド準同型)">
                <p>モノイド <InlineMath math="(M, \cdot, 1_M)" /> から <InlineMath math="(N, \circ, 1_N)" /> への写像 <InlineMath math="f : M \to N" /> が、任意の <InlineMath math="x, y \in M" /> に対して</p>
                <BlockMath math="f(xy) = f(x) \circ f(y), \qquad f(1_M) = 1_N" />
                <p>をみたすとき、<b>モノイド準同型（monoid homomorphism）</b>、または単に<b>準同型</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-5 (準同型の例)">
                <p>(1) 長さを対応させる写像 <InlineMath math="w \mapsto |w|" /> は、<InlineMath math="\Sigma^*" /> から <InlineMath math="(\mathbb{N}, +, 0)" /> への準同型である。実際 Proposition 1.1-1 (3) より <InlineMath math="|uv| = |u| + |v|" /> であり、<InlineMath math="|\varepsilon| = 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="n \mapsto 2^n" /> は、<InlineMath math="(\mathbb{N}, +, 0)" /> から <InlineMath math="(\mathbb{N}, \times, 1)" /> への準同型である。<InlineMath math="2^{m+n} = 2^m \cdot 2^n" /> であり、<InlineMath math="2^0 = 1" /> だからである。</p>
                <p className="mt-2">(3) <InlineMath math="n \mapsto n + 1" /> は、<InlineMath math="(\mathbb{N}, +, 0)" /> からそれ自身への準同型でない。<InlineMath math="f(0) = 1 \neq 0" /> となり、単位元が保たれない。</p>
            </ContentBox>

            <p className="leading-relaxed">語のモノイド <InlineMath math="\Sigma^*" /> からの準同型は、文字の行き先を決めるだけで、ただ 1 つに決まります。この性質を持つ <InlineMath math="\Sigma^*" /> は、<InlineMath math="\Sigma" /> が生成する自由モノイドと呼ばれます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (自由モノイドの普遍性)">
                <p><InlineMath math="M" /> をモノイドとし、<InlineMath math="f : \Sigma \to M" /> を写像とする。このとき、任意の文字 <InlineMath math="a \in \Sigma" /> に対して <InlineMath math="\hat f(a) = f(a)" /> をみたす準同型 <InlineMath math="\hat f : \Sigma^* \to M" /> が、ただ 1 つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在を示す。語 <InlineMath math="w = a_1 \cdots a_n" /> に対し</p>
                <BlockMath math="\hat f(w) = f(a_1) f(a_2) \cdots f(a_n)" />
                <p>と定める。右辺は <InlineMath math="M" /> での積であり、結合律により括弧の付け方によらない。<InlineMath math="n = 0" /> のときは <InlineMath math="\hat f(\varepsilon) = 1_M" /> とする。<InlineMath math="u" /> と <InlineMath math="v" /> の連接 <InlineMath math="uv" /> の文字の列は、<InlineMath math="u" /> の文字の列に <InlineMath math="v" /> の文字の列を続けたものなので、<InlineMath math="\hat f(uv) = \hat f(u)\hat f(v)" /> が成り立つ。よって <InlineMath math="\hat f" /> は準同型であり、定義から <InlineMath math="\hat f(a) = f(a)" /> である。</p>
                <p className="mt-2">一意性を示す。準同型 <InlineMath math="g : \Sigma^* \to M" /> が <InlineMath math="g(a) = f(a)" /> をみたすとする。<InlineMath math="g(\varepsilon) = 1_M = \hat f(\varepsilon)" /> である。長さ <InlineMath math="n - 1" /> の語で <InlineMath math="g = \hat f" /> とすると、長さ <InlineMath math="n" /> の語 <InlineMath math="w = ua" />（<InlineMath math="a \in \Sigma" />）に対し</p>
                <BlockMath math="g(w) = g(u) g(a) = \hat f(u) f(a) = \hat f(ua)" />
                <p>となる。よって帰納法により、すべての語で <InlineMath math="g = \hat f" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">延長 <InlineMath math="\hat f" /> は、文字の行き先を決めたあと、語を左から読んで行き先の積をとる計算にすぎません。具体的な計算で確かめます。</p>

            <ContentBox type="example" title="Example 1.1-6 (準同型の延長の計算)">
                <p><InlineMath math="\Sigma = \{a, b\}" /> として、<InlineMath math="M = (\mathbb{N}, +, 0)" /> への写像 <InlineMath math="f(a) = 1" />、<InlineMath math="f(b) = 2" /> を考える。延長 <InlineMath math="\hat f" /> は文字の値を足したものなので</p>
                <BlockMath math="\hat f(abba) = 1 + 2 + 2 + 1 = 6" />
                <p>である。一般に <InlineMath math="\hat f(w) = |w|_a + 2|w|_b" /> となる。ここで <InlineMath math="|w|_a" /> は <InlineMath math="w" /> に含まれる <InlineMath math="a" /> の個数を表す。同じ文字の行き先を <InlineMath math="M = (\mathbb{N}, \times, 1)" /> に変えて <InlineMath math="f(a) = 2" />、<InlineMath math="f(b) = 3" /> とすると、<InlineMath math="\hat f(abba) = 2 \cdot 3 \cdot 3 \cdot 2 = 36" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">言語と言語の演算</h2>

            <p className="leading-relaxed">語の集合として言語を定義します。言語は集合なので、和集合や共通部分などの集合演算ができます。それに加えて、語の連接から決まる演算があります。言語を 1 つ連接して作る言語、連接を何回でもくり返してできる言語（クリーネ閉包）は、第 2 章の正規表現の記号の意味になります。</p>

            <ContentBox type="definition" title="Definition 1.1-5 (言語・連接・冪・クリーネ閉包)">
                <p><InlineMath math="\Sigma" /> 上の<b>言語（language）</b>とは、<InlineMath math="\Sigma^*" /> の部分集合のことである。言語 <InlineMath math="L, M" /> に対し、和集合 <InlineMath math="L \cup M" />、共通部分 <InlineMath math="L \cap M" />、補集合 <InlineMath math="\overline{L} = \Sigma^* \setminus L" /> を考える。さらに次を定める。</p>
                <BlockMath math="LM = \{uv \mid u \in L,\ v \in M\}" />
                <p>これを <InlineMath math="L" /> と <InlineMath math="M" /> の<b>連接</b>という。<InlineMath math="L" /> の <InlineMath math="n" /> 個の連接 <InlineMath math="L \cdots L" /> を <b>冪（べき、power）</b><InlineMath math="L^n" /> と書き、<InlineMath math="L^0 = \{\varepsilon\}" /> とする。そして</p>
                <BlockMath math="L^* = \bigcup_{n \ge 0} L^n, \qquad L^+ = \bigcup_{n \ge 1} L^n" />
                <p>を、それぞれ <InlineMath math="L" /> の<b>クリーネ閉包（Kleene closure、クリーネ星、Kleene star）</b>、<b>正閉包（positive closure）</b>という。また <InlineMath math="L^R = \{w^R \mid w \in L\}" /> を <InlineMath math="L" /> の<b>反転</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-7 (言語の連接・冪・クリーネ閉包)">
                <p><InlineMath math="L = \{a, ab\}" />、<InlineMath math="M = \{b\}" /> とする。連接は次のとおりである。</p>
                <BlockMath math="\begin{aligned} LM &= \{ab, abb\}, \\ ML &= \{ba, bab\}, \\ L^2 &= \{aa, aab, aba, abab\} \end{aligned}" />
                <p className="mt-2"><InlineMath math="L^* = L^0 \cup L^1 \cup L^2 \cup \cdots" /> の短い語は、<InlineMath math="\varepsilon" />、<InlineMath math="a, ab" />、<InlineMath math="aa, aab, aba, abab" /> と続く。<InlineMath math="\varepsilon \notin L" /> なので、<InlineMath math="L^+ = L^* \setminus \{\varepsilon\}" /> である。反転は <InlineMath math="L^R = \{a, ba\}" /> である。</p>
                <p className="mt-2">空集合のクリーネ閉包は <InlineMath math="\varnothing^* = \{\varepsilon\}" /> である。<InlineMath math="\varnothing^0 = \{\varepsilon\}" /> であり、<InlineMath math="n \ge 1" /> では <InlineMath math="\varnothing^n = \varnothing" /> だからである。</p>
            </ContentBox>

            <p className="leading-relaxed">この例のように、<InlineMath math="LM" /> と <InlineMath math="ML" /> は一般に異なります。ただし、連接そのものは結合的で、和集合に対して分配します。クリーネ閉包については、再帰的な見方（<InlineMath math="L^* = \{\varepsilon\} \cup LL^*" />）が、以降の証明で何度も使われます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-3 (言語の演算の基本性質)">
                <p>言語 <InlineMath math="L, M, N" /> と言語の族 <InlineMath math="\{M_i\}_{i \in I}" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="(LM)N = L(MN)" />、<InlineMath math="\{\varepsilon\}L = L\{\varepsilon\} = L" /> である。</p>
                <p>(2) 和集合に対する分配律が成り立つ。</p>
                <BlockMath math="L\Bigl(\bigcup_{i \in I} M_i\Bigr) = \bigcup_{i \in I} LM_i" />
                <p>(3) <InlineMath math="L^* = \{\varepsilon\} \cup LL^*" /> である。</p>
                <p>(4) <InlineMath math="L^*L^* = L^*" /> であり、<InlineMath math="(L^*)^* = L^*" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 両辺とも、<InlineMath math="u \in L" />、<InlineMath math="v \in M" />、<InlineMath math="w \in N" /> による <InlineMath math="uvw" /> の全体である（Proposition 1.1-1 (1)）。<InlineMath math="\{\varepsilon\}" /> との連接は、Proposition 1.1-1 (2) より言語を変えない。</p>
                <p className="mt-2">(2) <InlineMath math="\displaystyle x \in L\Bigl(\bigcup_i M_i\Bigr)" /> は、ある <InlineMath math="u \in L" />、<InlineMath math="v \in M_i" />（ある <InlineMath math="i" />）により <InlineMath math="x = uv" /> と書けることと同値であり、これは <InlineMath math="\displaystyle x \in \bigcup_i LM_i" /> と同値である。</p>
                <p className="mt-2">(3) (1) より <InlineMath math="L^{n+1} = LL^n" /> である。したがって (2) より <InlineMath math="\displaystyle LL^* = \bigcup_{n \ge 0} L^{n+1} = \bigcup_{n \ge 1} L^n" /> であり、<InlineMath math="L^0 = \{\varepsilon\}" /> を加えると <InlineMath math="L^*" /> になる。</p>
                <p className="mt-2">(4) (1) より <InlineMath math="L^mL^n = L^{m+n}" /> である。分配律を和集合の族に使うと、次を得る。</p>
                <BlockMath math="L^*L^* = \bigcup_{m, n \ge 0} L^{m+n} = L^*" />
                <p>最後の等号は、各 <InlineMath math="k" /> が <InlineMath math="m + n" /> の形に書けるからである。<InlineMath math="(L^*)^*" /> については、<InlineMath math="L^* = (L^*)^1 \subseteq (L^*)^*" /> である。逆に <InlineMath math="(L^*)^n \subseteq L^*" /> を <InlineMath math="n" /> に関する帰納法で示す。<InlineMath math="n = 0" /> では <InlineMath math="\{\varepsilon\} \subseteq L^*" /> であり、<InlineMath math="n \ge 1" /> では <InlineMath math="(L^*)^n = (L^*)^{n-1}L^* \subseteq L^*L^* = L^*" /> である。よって <InlineMath math="(L^*)^* \subseteq L^*" /> が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分配律が成り立つ範囲を、正確に押さえておくことも大切です。連接は和集合には分配しますが、共通部分には分配しません。</p>

            <ContentBox type="example" title="Example 1.1-8 (共通部分に分配しない例)">
                <p><InlineMath math="L = \{\varepsilon, a\}" />、<InlineMath math="M = \{a\}" />、<InlineMath math="N = \{aa\}" /> とする。<InlineMath math="M \cap N = \varnothing" /> なので <InlineMath math="L(M \cap N) = \varnothing" /> である。一方 <InlineMath math="LM = \{a, aa\}" />、<InlineMath math="LN = \{aa, aaa\}" /> なので</p>
                <BlockMath math="LM \cap LN = \{aa\} \neq \varnothing" />
                <p>となる。よって <InlineMath math="L(M \cap N) \neq LM \cap LN" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでの演算の役割を、第 2 章との関係でまとめておきます。</p>

            <ContentBox type="remark" title="言語の演算と正規表現">
                <p>和集合、連接、クリーネ閉包の 3 つは、第 2 章で正規表現の記号 <InlineMath math="|" />、並置、<InlineMath math="{}^*" /> の意味になります。補集合と共通部分は正規表現の記号にはなりませんが、第 2 章の閉包性で、これらの演算でも正規言語が閉じることを示します。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">言語の個数</h2>

            <p className="leading-relaxed">語は無限にありますが、1 つひとつを数え上げることはできます。一方、言語は語の集合なので、その全体はもっと大きくなります。この大きさの違いが、「言語のうち、計算でうまく扱えるものは少ない」という事実の出発点です。</p>

            <ContentBox type="proposition" title="Proposition 1.1-4 (語と言語の個数)">
                <p><InlineMath math="\Sigma" /> をアルファベットとする。</p>
                <p>(1) <InlineMath math="\Sigma^*" /> は可算無限集合である。</p>
                <p>(2) <InlineMath math="\Sigma" /> 上の言語全体の集合 <InlineMath math="\mathcal{P}(\Sigma^*)" /> は非可算である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Sigma = \{c_1, \ldots, c_k\}" /> と、文字に順序 <InlineMath math="c_1 < \cdots < c_k" /> を 1 つ決める。語を、長さの小さい順に並べ、同じ長さの語は辞書式順序で並べる。各 <InlineMath math="\Sigma^n" /> は <InlineMath math="k^n" /> 個の語からなる有限集合なので、どの語の前にも、有限個の語しかない。語 <InlineMath math="w" /> に、それより前の語の個数 <InlineMath math="\varphi(w)" /> を対応させると、<InlineMath math="\varphi" /> は単射である。また各 <InlineMath math="\Sigma^n" /> は空でないので語は無限にあり、<InlineMath math="\varphi" /> の値は <InlineMath math="0, 1, 2, \ldots" /> のすべてをとる。よって <InlineMath math="\varphi : \Sigma^* \to \mathbb{N}" /> は全単射である。</p>
                <p className="mt-2">(2) (1) より <InlineMath math="\mathcal{P}(\Sigma^*)" /> は <InlineMath math="\mathcal{P}(\mathbb{N})" /> と対等である。2-4 素朴集合論 の Theorem 5.4-1（カントールの定理）より、<InlineMath math="\mathcal{P}(\mathbb{N})" /> の濃度は <InlineMath math="\mathbb{N}" /> の濃度より真に大きいので、可算でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<><InlineMath math="\Sigma = \{a, b\}" /> の語を、長さの順に並べ、同じ長さの語は辞書式順序で並べた図。各語の下の数が、その語の前にある語の個数 <InlineMath math="\varphi(w)" /> である。</>}>
                <Fig1_1_1 />
            </Figure>

            <p className="leading-relaxed">1 文字だけのアルファベットでは、事情がいっそう見やすくなります。</p>

            <ContentBox type="example" title="Example 1.1-9 (1 文字のアルファベット)">
                <p><InlineMath math="\Sigma = \{a\}" /> とする。語は <InlineMath math="a^n" />（<InlineMath math="n \ge 0" />）の形に限られ、<InlineMath math="a^n \mapsto n" /> は <InlineMath math="\Sigma^*" /> から <InlineMath math="\mathbb{N}" /> への全単射である。したがって言語 <InlineMath math="L" /> は、<InlineMath math="S = \{n \mid a^n \in L\}" /> という <InlineMath math="\mathbb{N}" /> の部分集合と 1 対 1 に対応する。たとえば偶数全体 <InlineMath math="S = \{0, 2, 4, \ldots\}" /> は言語 <InlineMath math="\{a^{2m} \mid m \ge 0\}" /> に、素数全体は <InlineMath math="\{a^p \mid p \text{ は素数}\}" /> に対応する。<InlineMath math="\mathbb{N}" /> の部分集合は非可算個あるので、<InlineMath math="\{a\}" /> 上だけでも言語は非可算個ある。</p>
            </ContentBox>

            <p className="leading-relaxed">この対応を使うと、言語の個数について、次の重要な帰結が得られます。</p>

            <ContentBox type="remark" title="言語は多いが、記述できる言語は可算個">
                <p>Proposition 1.1-4 (2) から、次のことがわかります。オートマトンも文法もプログラムも、有限のアルファベット上の有限の長さの文字列として書き表せます。有限の長さの文字列は可算個しかないので、そのような記述で定められる言語は、高々可算個しかありません。言語全体は非可算個あるので、ほとんどすべての言語は、有限の記述をもちません。以降の章では、有限の記述で定まる言語の中に、どのような階層があるかを調べていきます。</p>
            </ContentBox>

            <p className="leading-relaxed">次の §1.2 では、有限の記述の最初の例として、状態を有限個しかもたない機械、決定性有限オートマトンを定義します。この節の連接と閉包の演算は、そこで受理される言語を調べるときに、そのまま使われます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>アルファベット上の文字の有限列を語といい、語と語をつなぐ操作が連接である。連接は結合的で、空語が単位元であり、長さは足される。</li>
                    <li>結合律と単位元をもつ演算の組がモノイドである。<InlineMath math="\Sigma^*" /> は連接についてモノイドであり、文字の行き先を決めると、準同型がただ 1 つに延びる（Proposition 1.1-2）。</li>
                    <li>言語は語の集合である。和集合などの集合演算のほか、連接、冪、クリーネ閉包 <InlineMath math="L^*" /> が定義され、連接は和集合に分配するが共通部分には分配しない。</li>
                    <li><InlineMath math="\Sigma^*" /> は可算無限、言語全体は非可算であり、有限の記述をもつ言語は可算個しかない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
