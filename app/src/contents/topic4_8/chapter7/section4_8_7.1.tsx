import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DefinitionOfChaos() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">決定論的な系でありながら、長い時間の挙動が予測できない現象を、カオスとよびます。本節では、「初期値のわずかな違いが拡大する」「軌道が空間全体に行き渡る」「周期軌道が稠密に存在する」という直観を、数学的な定義にし、これらの性質の関係を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">初期値鋭敏依存性</h2>

            <ContentBox type="definition" title="Definition 7.1-1 (初期値鋭敏依存性)">
                <p>距離空間 <InlineMath math="(X,d)" /> 上の連続写像 <InlineMath math="f" /> が<b>初期値鋭敏依存性（sensitive dependence on initial conditions）</b>をもつとは、ある <InlineMath math="\delta_0>0" /> が存在して、任意の <InlineMath math="x\in X" /> と任意の <InlineMath math="\varepsilon>0" /> に対し、次を満たす <InlineMath math="y" /> と <InlineMath math="n\ge0" /> が存在することをいう。</p>
                <BlockMath math="d(x,y)<\varepsilon, \qquad d(f^n(x),f^n(y))\ge\delta_0" />
                <p>この <InlineMath math="\delta_0" /> を<b>鋭敏性定数（sensitivity constant）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (シフト写像の鋭敏性)">
                <p>全シフト <InlineMath math="(\Sigma_2,\sigma)" /> は、鋭敏性定数 <InlineMath math="\delta_0 = 1" /> をもつ。実際、<InlineMath math="x\in\Sigma_2" /> と <InlineMath math="\varepsilon>0" /> に対し、<InlineMath math="2^{-n}<\varepsilon" /> となる <InlineMath math="n" /> をとり、<InlineMath math="y" /> を、<InlineMath math="x" /> と第 <InlineMath math="n" /> 成分のみ異なる列とする。<InlineMath math="d(x,y) = 2^{-n}<\varepsilon" /> で、<InlineMath math="\sigma^n(x)" /> と <InlineMath math="\sigma^n(y)" /> は第0成分で異なるので、<InlineMath math="d(\sigma^n(x),\sigma^n(y)) = 2^0 = 1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">鋭敏性は、小さな誤差が有限の大きさまで拡大することを表します。ただし、鋭敏性だけでは、軌道が複雑に動くとは限りません。そこで、次の定義が用いられます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">デバニーのカオス</h2>

            <ContentBox type="definition" title="Definition 7.1-2 (デバニーの意味のカオス)">
                <p>距離空間 <InlineMath math="X" /> 上の連続写像 <InlineMath math="f" /> が、次の3条件を満たすとき、<InlineMath math="f" /> は<b>デバニーの意味でカオス的（chaotic in the sense of Devaney）</b>であるという。</p>
                <p>(C1) <InlineMath math="f" /> は位相的推移的である（Definition 1.4-1）。</p>
                <p>(C2) 周期点の全体が <InlineMath math="X" /> で稠密である。</p>
                <p>(C3) <InlineMath math="f" /> は初期値鋭敏依存性をもつ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-2 (シフトのカオス性)">
                <p>全シフト <InlineMath math="(\Sigma_2,\sigma)" /> は、Proposition 2.4-1 により (C1) と (C2) を満たし、Example 7.1-1 により (C3) を満たすので、デバニーの意味でカオス的である。</p>
            </ContentBox>
            <p className="leading-relaxed">実は、(C1) と (C2) から (C3) が自動的に従います。</p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (推移性と周期点の稠密性から鋭敏性が従う)">
                <p><InlineMath math="X" /> を無限個の点をもつ距離空間とし、連続写像 <InlineMath math="f:X\to X" /> が位相的推移的で、周期点が稠密であるとする。このとき、<InlineMath math="f" /> は初期値鋭敏依存性をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>周期点の集合 <InlineMath math="\mathrm{Per}(f)" /> が有限なら閉集合なので、稠密性から <InlineMath math="\mathrm{Per}(f) = X" /> が有限となり、仮定に反する。したがって <InlineMath math="\mathrm{Per}(f)" /> は無限集合である。周期軌道は有限集合なので、相異なる周期軌道が無限に存在する。そこで、周期点 <InlineMath math="q_1,q_2" /> を、軌道 <InlineMath math="O(q_1),O(q_2)" /> が互いに素となるようにとり、有限集合どうしの距離を <InlineMath math="\delta = d(O(q_1),O(q_2))>0" /> とおく。<InlineMath math="\delta_0 = \delta/8" /> が鋭敏性定数になることを示す。</p>
                <p>任意の <InlineMath math="x\in X" /> をとる。<InlineMath math="O(q_1)" /> の最近点 <InlineMath math="a" /> と <InlineMath math="O(q_2)" /> の最近点 <InlineMath math="b" /> について、<InlineMath math="d(x,a)+d(x,b)\ge d(a,b)\ge\delta" /> なので、<InlineMath math="i = 1" /> か <InlineMath math="2" /> で <InlineMath math="d(x,O(q_i))\ge\delta/2" /> となる。このような <InlineMath math="i" /> を固定し、<InlineMath math="q = q_i" /> とおく。</p>
                <p>任意の <InlineMath math="\varepsilon>0" /> に対し、<InlineMath math="\varepsilon' = \min(\varepsilon,\delta/8)" /> とし、<InlineMath math="U = B(x,\varepsilon')" /> とおく。周期点の稠密性から、<InlineMath math="U" /> に周期点 <InlineMath math="p" /> がある。その周期を <InlineMath math="n" /> とする。次の集合を考える。</p>
                <BlockMath math="V = \bigcap_{k=0}^n f^{-k}\bigl(B(f^k(q),\delta/8)\bigr)" />
                <p><InlineMath math="V" /> は開集合で、<InlineMath math="q\in V" /> である。推移性から、ある <InlineMath math="y\in U" /> と <InlineMath math="m\ge1" /> が存在して <InlineMath math="f^m(y)\in V" /> となる。<InlineMath math="j = \lfloor m/n\rfloor+1" />、<InlineMath math="k = nj-m" /> とおくと、<InlineMath math="1\le k\le n" /> で、<InlineMath math="f^{nj}(y) = f^k(f^m(y))\in B(f^k(q),\delta/8)" /> である。</p>
                <p><InlineMath math="f^k(q)\in O(q)" /> と <InlineMath math="d(x,O(q))\ge\delta/2" /> から、<InlineMath math="d(x,f^{nj}(y))>\delta/2-\delta/8 = 3\delta/8" /> である。一方、<InlineMath math="f^{nj}(p) = p" /> で <InlineMath math="d(x,p)<\delta/8" /> なので、次が成り立つ。</p>
                <BlockMath math="d(f^{nj}(y),f^{nj}(p))>\frac{3\delta}{8}-\frac{\delta}{8} = \frac{\delta}{4}" />
                <p>三角不等式により、<InlineMath math="d(f^{nj}(x),f^{nj}(y))" /> と <InlineMath math="d(f^{nj}(x),f^{nj}(p))" /> の少なくとも一方は <InlineMath math="\delta/8" /> より大きい。<InlineMath math="y,p" /> はともに <InlineMath math="B(x,\varepsilon)" /> の点なので、鋭敏性が示された。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">円周上の2倍写像も、同様にカオス的です。</p>

            <ContentBox type="example" title="Example 7.1-3 (2倍写像)">
                <p>円周 <InlineMath math="\mathbb{R}/\mathbb{Z}" /> 上の2倍写像 <InlineMath math="T(x) = 2x\bmod1" /> は、2進展開を通して、全シフト <InlineMath math="\Sigma_2" /> と（2進有理数を除いて）対応し、<InlineMath math="T" /> がシフトに対応する。周期点は、有理数 <InlineMath math="k/(2^n-1)" /> で稠密であり、<InlineMath math="T" /> は位相的推移的である。Theorem 7.1-1 から鋭敏性も従い、<InlineMath math="T" /> はデバニーの意味でカオス的である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リー＝ヨークのカオス</h2>
            <p className="leading-relaxed">区間写像のカオスには、軌道どうしの接近と離反の繰り返しに注目する、もう1つの定義があります。</p>

            <ContentBox type="definition" title="Definition 7.1-3 (リー＝ヨークの意味のカオス)">
                <p>距離空間 <InlineMath math="X" /> 上の連続写像 <InlineMath math="f" /> について、部分集合 <InlineMath math="S\subset X" /> が<b>散乱集合（scrambled set）</b>であるとは、<InlineMath math="S" /> の相異なる任意の2点 <InlineMath math="x,y" /> が、次の2条件を満たすことをいう。</p>
                <BlockMath math="\limsup_{n\to\infty}d(f^n(x),f^n(y))>0" />
                <BlockMath math="\liminf_{n\to\infty}d(f^n(x),f^n(y)) = 0" />
                <p>非可算な散乱集合をもつとき、<InlineMath math="f" /> は<b>リー＝ヨークの意味でカオス的（Li–Yorke chaotic）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-4 (全シフトの散乱対)">
                <p>全シフト <InlineMath math="\Sigma_2" /> で、<InlineMath math="x = (0,0,0,\ldots)" /> と、第 <InlineMath math="s_1<s_2<\cdots" /> 成分のみが1で、差 <InlineMath math="s_{k+1}-s_k" /> が <InlineMath math="\infty" /> に発散する列 <InlineMath math="y" /> を考える。<InlineMath math="n = s_k" /> では、<InlineMath math="\sigma^n(y)" /> の第0成分が1で、<InlineMath math="d(\sigma^n(x),\sigma^n(y)) = 1" /> である。<InlineMath math="n = s_k+1" /> では、最初に1が現れるのが第 <InlineMath math="s_{k+1}-s_k-1" /> 成分なので、距離は <InlineMath math="2^{-(s_{k+1}-s_k-1)}\to0" /> である。よって <InlineMath math="\limsup = 1>0" />、<InlineMath math="\liminf = 0" /> で、<InlineMath math="\{x,y\}" /> は散乱集合である。</p>
            </ContentBox>
            <p className="leading-relaxed">全シフトでは、そのような列を非可算個とれることが知られています。</p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (全シフトの散乱集合)">
                <p>全シフト <InlineMath math="(\Sigma_2,\sigma)" /> は、非可算な散乱集合をもつ。したがって、リー＝ヨークの意味でカオス的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>0-1語の2分木の頂点を、自然数 <InlineMath math="k = 1,2,\ldots" /> で番号付ける。実数 <InlineMath math="r\in[0,1)" /> の2進展開の接頭語として現れる頂点で1、それ以外で0となる列を <InlineMath math="a(r) = (a_k(r))_{k\ge1}" /> とする。<InlineMath math="r\ne r'" /> とし、2進展開が第 <InlineMath math="\ell" /> 桁で初めて異なるとする。第 <InlineMath math="\ell" /> 桁より深い各階層で、<InlineMath math="r" /> の経路上の頂点では <InlineMath math="a_k(r) = 1,\ a_k(r') = 0" /> なので、<InlineMath math="a(r)" /> と <InlineMath math="a(r')" /> は無限個の <InlineMath math="k" /> で異なる。また、どちらの経路上にもない頂点が各階層にあるので、無限個の <InlineMath math="k" /> で一致する。</p>
                <p>各 <InlineMath math="r" /> に対し、列 <InlineMath math="x^r\in\Sigma_2" /> を、次のブロックを <InlineMath math="k = 1,2,\ldots" /> の順に連結して定める。</p>
                <BlockMath math="B_k(r) = \underbrace{0\cdots0}_{k}\,a_k(r)" />
                <p><InlineMath math="s_k" /> を第 <InlineMath math="k" /> ブロックの先頭位置とする。<InlineMath math="r\ne r'" /> について、<InlineMath math="a_k(r) = a_k(r')" /> となる無限個の <InlineMath math="k" /> では、<InlineMath math="x^r" /> と <InlineMath math="x^{r'}" /> は、位置 <InlineMath math="s_k" /> から先頭の <InlineMath math="k+1" /> 成分が一致する（ブロック全体が同じで、それ以前の部分は無関係）ので、<InlineMath math="d(\sigma^{s_k}(x^r),\sigma^{s_k}(x^{r'}))\le2^{-(k+1)}\to0" /> となり、<InlineMath math="\liminf = 0" /> である。一方、<InlineMath math="a_k(r)\ne a_k(r')" /> となる無限個の <InlineMath math="k" /> では、位置 <InlineMath math="s_k+k" /> の成分が異なるので、<InlineMath math="d(\sigma^{s_k+k}(x^r),\sigma^{s_k+k}(x^{r'})) = 1" /> で、<InlineMath math="\limsup>0" /> である。したがって、<InlineMath math="\{x^r : r\in[0,1)\}" /> は非可算な散乱集合である（<InlineMath math="r\ne r'" /> なら <InlineMath math="x^r\ne x^{r'}" /> もこの議論から従う）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">カオスの2つの定義は、それぞれ異なる側面を捉えています。</p>

            <ContentBox type="remark" title="カオスの定義の比較">
                <p>デバニーの定義は、位相的な構造（推移性、周期点の稠密性）によって、系全体のふるまいを特徴づけます。リー＝ヨークの定義は、散乱集合という、軌道の対の接近と離反の繰り返しに注目します。区間写像では、Theorem 2.2-1 により、周期3の軌道があれば、すべての周期の軌道が存在し、リー＝ヨークの意味でカオス的です。ただし、この2つは同値ではなく、一方を満たして他方を満たさない例があります。次節では、軌道の拡大率を数値化する、もう1つの尺度（リャプノフ指数）を導入します。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>初期値鋭敏依存性は、近い2点が有限の距離まで離れる性質である（Definition 7.1-1）。</li>
                    <li>デバニーのカオスは、推移性・周期点の稠密性・鋭敏性の3条件で定義される。無限距離空間では、前の2つから鋭敏性が従う（Definition 7.1-2、Theorem 7.1-1）。</li>
                    <li>リー＝ヨークのカオスは、非可算な散乱集合の存在で定義され、全シフトはこれも満たす（Definition 7.1-3、Proposition 7.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
