import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GaussLemma() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                整数係数の多項式が有理数係数の範囲で因数分解できるなら、実は整数係数の範囲でも因数分解できます。この事実の背後にあるのが、原始多項式の積は原始的であるというガウスの補題です。この節では、UFD <InlineMath math="D" /> とその商体 <InlineMath math="K = \mathrm{Frac}(D)" /> について、多項式の内容と原始多項式を定義し、ガウスの補題とその帰結を証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">内容と原始多項式</h2>

            <p className="leading-relaxed">
                UFD では最大公約数が存在するので（Theorem 7.4-1）、多項式の係数全体の最大公約数を考えることができます。
            </p>

            <ContentBox type="definition" title="Definition 8.2-1 (内容と原始多項式)">
                <p><InlineMath math="D" /> を UFD とする。<InlineMath math="0" /> でない <InlineMath math="f = a_0 + a_1 x + \cdots + a_n x^n \in D[x]" /> の係数の最大公約数 <InlineMath math="\gcd(a_0, \ldots, a_n)" /> を <InlineMath math="f" /> の<b>内容</b>（content）といい、<InlineMath math="c(f)" /> と書く（単元倍を除いて定まる）。<InlineMath math="c(f) \sim 1" />、すなわち係数の公約数が単元だけであるとき、<InlineMath math="f" /> を<b>原始多項式</b>（primitive polynomial）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.2-1 (内容の計算)">
                <p><InlineMath math="\mathbb{Z}[x]" /> で <InlineMath math="f = 6x^2 + 4x + 2" /> は <InlineMath math="c(f) = \gcd(6, 4, 2) = 2" /> で、<InlineMath math="f = 2(3x^2 + 2x + 1)" /> である。<InlineMath math="3x^2 + 2x + 1" /> は <InlineMath math="\gcd(3, 2, 1) = 1" /> なので原始多項式である。モニック多項式は最高次係数が <InlineMath math="1" /> なので常に原始的である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="K[x]" /> の多項式は、分母を払って内容で割ることで、定数と原始多項式の積に書けます。以下で、<InlineMath math="a \in D" /> と <InlineMath math="g \in D[x]" /> について <InlineMath math="c(ag) \sim a\,c(g)" /> となることを使います（各既約元の指数の最小値をとる操作が、<InlineMath math="a" /> の指数を加えることと可換であるため）。
            </p>

            <ContentBox type="lemma" title="Lemma 8.2-1 (原始多項式への分解)">
                <p><InlineMath math="K[x]" /> の <InlineMath math="0" /> でない多項式 <InlineMath math="f" /> は、<InlineMath math="c \in K^\times" /> と原始多項式 <InlineMath math="f_0 \in D[x]" /> を用いて <InlineMath math="f = c f_0" /> と書ける。この表示は <InlineMath math="D" /> の単元倍を除いて一意である。すなわち <InlineMath math="cf_0 = c'f_0'" /> なら <InlineMath math="c' = uc" />、<InlineMath math="f_0 = uf_0'" /> となる <InlineMath math="u \in D^\times" /> がある。さらに <InlineMath math="f \in D[x]" /> なら <InlineMath math="c \in D" /> で、<InlineMath math="c \sim c(f)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>存在。</b><InlineMath math="f" /> の係数の分母の積を <InlineMath math="d \in D \setminus \{0\}" /> とすると <InlineMath math="df \in D[x]" /> である。<InlineMath math="df = c(df) f_0" />（<InlineMath math="f_0" /> は原始的）と書けるので、<InlineMath math="f = (c(df)/d) f_0" /> である。</p>
                <p className="mt-2"><b>一意性。</b><InlineMath math="cf_0 = c'f_0'" /> とし、<InlineMath math="c, c'" /> の分母を払って <InlineMath math="af_0 = a'f_0'" />（<InlineMath math="a, a' \in D \setminus \{0\}" />、<InlineMath math="c'/c = a/a'" />）とする。両辺の内容をとると <InlineMath math="a \sim a\,c(f_0) \sim c(af_0) = c(a'f_0') \sim a'" /> なので、<InlineMath math="a = ua'" />（<InlineMath math="u \in D^\times" />）である。消去法則より <InlineMath math="uf_0 = f_0'" /> であり、<InlineMath math="c' = uc" /> を得る（<InlineMath math="c'/c = a/a' = u" />）。<InlineMath math="f \in D[x]" /> なら <InlineMath math="f = c(f) \cdot (f/c(f))" /> も表示の 1 つなので、一意性から <InlineMath math="c \sim c(f)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                有理数係数の多項式で、この分解を求めてみます。
            </p>

            <ContentBox type="example" title="Example 8.2-2 (有理数係数の多項式の分解)">
                <p><InlineMath math="f = \frac{2}{3}x^2 + \frac{1}{2}x \in \mathbb{Q}[x]" /> とする。分母の最小公倍数 <InlineMath math="6" /> を掛けると <InlineMath math="6f = 4x^2 + 3x" /> で、これは原始多項式である（<InlineMath math="\gcd(4, 3) = 1" />）。よって</p>
                <BlockMath math="\frac{2}{3}x^2 + \frac{1}{2}x = \frac{1}{6}(4x^2 + 3x)" />
                <p>であり、<InlineMath math="c = 1/6" />、<InlineMath math="f_0 = 4x^2 + 3x" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウスの補題とその帰結</h2>

            <p className="leading-relaxed">
                原始多項式の積が原始的であることを、素元で割った剰余環に移して証明します。素元 <InlineMath math="p" /> による剰余環 <InlineMath math="D/(p)" /> は整域なので、その上の多項式環も整域であることが鍵です。
            </p>

            <ContentBox type="theorem" title="Theorem 8.2-1 (ガウスの補題)">
                <p><InlineMath math="D" /> を UFD とする。<InlineMath math="f, g \in D[x]" /> が原始多項式ならば、<InlineMath math="fg" /> も原始多項式である。より一般に、<InlineMath math="0" /> でない <InlineMath math="f, g \in D[x]" /> について <InlineMath math="c(fg) \sim c(f)c(g)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f, g" /> を原始多項式とし、<InlineMath math="fg" /> が原始的でないと仮定する。<InlineMath math="c(fg)" /> は単元でないので、それを割る既約元 <InlineMath math="p" /> がある。<InlineMath math="p" /> は素元なので（Theorem 7.2-1）、<InlineMath math="\bar{D} = D/(p)" /> は整域であり、Theorem 4.1-1 より <InlineMath math="\bar{D}[x]" /> も整域である。係数を <InlineMath math="\bar{D}" /> に還元する準同型 <InlineMath math="D[x] \to \bar{D}[x]" /> を考えると、<InlineMath math="p" /> は <InlineMath math="fg" /> のすべての係数を割るので <InlineMath math="\bar{f}\bar{g} = \overline{fg} = 0" /> である。よって <InlineMath math="\bar{f} = 0" /> または <InlineMath math="\bar{g} = 0" />、すなわち <InlineMath math="p" /> が <InlineMath math="f" /> または <InlineMath math="g" /> のすべての係数を割ることになり、原始性に反する。</p>
                <p className="mt-2">一般の場合は <InlineMath math="f = c(f)f_0" />、<InlineMath math="g = c(g)g_0" /> と書くと <InlineMath math="fg = c(f)c(g) f_0 g_0" /> で、<InlineMath math="f_0 g_0" /> は原始的なので、Lemma 8.2-1 の最後の主張より <InlineMath math="c(fg) \sim c(f)c(g)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 8.2-3 (原始多項式の積)">
                <p><InlineMath math="(2x + 1)(3x + 2) = 6x^2 + 7x + 2" /> であり、<InlineMath math="\gcd(6, 7, 2) = 1" /> なので確かに原始的である。また <InlineMath math="(2x + 2)(3x + 3) = 6x^2 + 12x + 6" /> の内容は <InlineMath math="6 = 2 \cdot 3 = c(2x + 2)\,c(3x + 3)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ガウスの補題の最も重要な帰結は、<InlineMath math="D[x]" /> と <InlineMath math="K[x]" /> での既約性の比較です。
            </p>

            <ContentBox type="corollary" title={<span>Corollary 8.2-1 (<InlineMath math="D[x]" /> と <InlineMath math="K[x]" /> での既約性)</span>}>
                <p><InlineMath math="D" /> を UFD、<InlineMath math="K" /> をその商体とする。次数が正の原始多項式 <InlineMath math="f \in D[x]" /> について、<InlineMath math="f" /> が <InlineMath math="D[x]" /> で既約であることと、<InlineMath math="K[x]" /> で既約であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K[x]" /> で既約とし、<InlineMath math="f = gh" />（<InlineMath math="g, h \in D[x]" />）とする。<InlineMath math="K[x]" /> での既約性より、<InlineMath math="g" /> または <InlineMath math="h" /> は <InlineMath math="K[x]" /> の単元、すなわち次数 <InlineMath math="0" /> である。たとえば <InlineMath math="g = d \in D" /> なら <InlineMath math="d" /> は <InlineMath math="f" /> のすべての係数を割るので、原始性より <InlineMath math="d \in D^\times = D[x]^\times" /> である。<InlineMath math="f" /> は次数が正なので <InlineMath math="0" /> でも単元でもなく、<InlineMath math="D[x]" /> で既約である。</p>
                <p className="mt-2">逆に <InlineMath math="K[x]" /> で <InlineMath math="f = GH" />（<InlineMath math="\deg G, \deg H \geq 1" />）と分解したとする。Lemma 8.2-1 より <InlineMath math="G = aG_0" />、<InlineMath math="H = bH_0" />（<InlineMath math="G_0, H_0" /> は原始的）と書ける。<InlineMath math="f = (ab) G_0 H_0" /> で <InlineMath math="G_0 H_0" /> はガウスの補題より原始的なので、Lemma 8.2-1 の一意性を <InlineMath math="f = 1 \cdot f" /> と比べて <InlineMath math="ab \in D^\times" /> である。よって <InlineMath math="f = (abG_0) H_0" /> は <InlineMath math="D[x]" /> での次数正の 2 つの多項式の積であり、<InlineMath math="D[x]" /> で既約でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Z}" /> の場合には、有理数の根の候補を有限個に絞り込むことができます。
            </p>

            <ContentBox type="proposition" title="Proposition 8.2-1 (有理根定理)">
                <p><InlineMath math="f = a_n x^n + \cdots + a_1 x + a_0 \in \mathbb{Z}[x]" />（<InlineMath math="a_n \neq 0" />）が有理数の根 <InlineMath math="p/q" />（<InlineMath math="\gcd(p, q) = 1" />、<InlineMath math="q > 0" />）をもつならば、<InlineMath math="p \mid a_0" /> かつ <InlineMath math="q \mid a_n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(p/q) = 0" /> の両辺に <InlineMath math="q^n" /> を掛けると</p>
                <BlockMath math="a_n p^n + a_{n-1}p^{n-1}q + \cdots + a_0 q^n = 0" />
                <p>である。<InlineMath math="a_0 q^n" /> 以外の項は <InlineMath math="p" /> で割り切れるので <InlineMath math="p \mid a_0 q^n" /> であり、<InlineMath math="\gcd(p, q^n) = 1" /> なのでユークリッドの補題より <InlineMath math="p \mid a_0" /> である。同様に <InlineMath math="a_n p^n" /> 以外の項は <InlineMath math="q" /> で割り切れるので <InlineMath math="q \mid a_n p^n" />、したがって <InlineMath math="q \mid a_n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                3 次以下の多項式では、根がなければ既約なので、有理根定理で既約性が判定できます。
            </p>

            <ContentBox type="example" title={<span>Example 8.2-4 (<InlineMath math="x^3 + x + 1" /> の既約性)</span>}>
                <p><InlineMath math="f = x^3 + x + 1" /> の有理根の候補は、Proposition 8.2-1 より <InlineMath math="\pm 1" /> だけである。<InlineMath math="f(1) = 3" />、<InlineMath math="f(-1) = -1" /> なので有理根はない。<InlineMath math="f" /> が <InlineMath math="\mathbb{Q}[x]" /> で分解するなら 1 次の因子をもち、因数定理より有理根をもつので、<InlineMath math="f" /> は <InlineMath math="\mathbb{Q}[x]" /> で既約である。<InlineMath math="f" /> は原始的なので、Corollary 8.2-1 より <InlineMath math="\mathbb{Z}[x]" /> でも既約である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ガウスの補題の歴史について補足します。
            </p>

            <ContentBox type="remark" title="ガウスの補題の由来">
                <p>ガウスは『整数論研究』（1801 年）で、整数係数のモニック多項式が有理数係数のモニック多項式の積に分解すれば、それらの因子は実は整数係数であることを示しました。これが現在ガウスの補題と呼ばれるものの原型です。Corollary 8.2-1 により、整数係数の多項式の因数分解の問題は、有理数係数の問題に帰着されます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>UFD 上の多項式の係数の最大公約数を内容といい、内容が単元の多項式を原始多項式という。</li>
                    <li><InlineMath math="K[x]" /> の多項式は定数と原始多項式の積に単元倍を除いて一意に書ける。</li>
                    <li>ガウスの補題：原始多項式の積は原始的であり、<InlineMath math="c(fg) \sim c(f)c(g)" />。</li>
                    <li>次数正の原始多項式の既約性は <InlineMath math="D[x]" /> と <InlineMath math="K[x]" /> で一致する。</li>
                    <li>有理根定理により、整数係数多項式の有理根の候補は有限個に絞られる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
