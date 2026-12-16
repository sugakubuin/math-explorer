import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Divisors() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">射影曲線の上では、全体で正則な関数は定数しかありません。おもしろい関数には必ず極があります。そこで、どの点にどれだけの極を許すか、どの点に零点を要求するかを指定して、条件を満たす関数を調べます。</p>

            <p className="leading-relaxed">点の形式的な和である除数は、そのための言葉です。以下、<InlineMath math="C" /> は非特異射影曲線、<InlineMath math="K = k(C)" /> とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">除数</h2>

            <ContentBox type="definition" title="Definition 5.4-1 (除数)">
                <p>点の有限形式和 <InlineMath math="\displaystyle D = \sum n_P P" />（<InlineMath math="n_P \in \mathbb{Z}" />）を<b>除数</b>という。<InlineMath math="\displaystyle \deg D = \sum n_P" /> を<b>次数</b>という。すべての <InlineMath math="n_P \geq 0" /> のとき<b>有効</b>といい、<InlineMath math="D \geq 0" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (除数の例)">
                <p><InlineMath math="\mathbb{P}^1" /> の点 <InlineMath math="0" />、<InlineMath math="1" /> に対し、<InlineMath math="D = 2 [0] - [1]" /> は次数 <InlineMath math="1" /> の除数で、有効でない。</p>
            </ContentBox>

            <p className="leading-relaxed">除数は、点ごとに整数を 1 つずつ割り当てた帳簿のようなものです。中でも重要なのは、関数の零点と極を記録した除数です。これが除数になるためには、零点と極が有限個でなければなりません。まずそれを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (零点と極の有限性)">
                <p><InlineMath math="f \in K^{\times}" /> に対して、<InlineMath math="\mathrm{ord}_P f \neq 0" /> となる点は有限個である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> が正則な空でない開集合 <InlineMath math="U" /> の外は有限である（Proposition 5.1-1）。<InlineMath math="U" /> での零点は、<InlineMath math="f" /> が恒等的に <InlineMath math="0" /> でないので真の閉部分集合で、有限である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">有限性により、次の定義ができます。関数から作られる除数は特別なので、それだけの違いしかない 2 つの除数は同じ仲間とみなします。</p>

            <ContentBox type="definition" title="Definition 5.4-2 (主除数と線形同値)">
                <p><InlineMath math="f \in K^{\times}" /> に対して <InlineMath math="\displaystyle \mathrm{div}(f) = \sum (\mathrm{ord}_P f) P" /> を<b>主除数</b>という。<InlineMath math="D - D'" /> が主除数のとき、<InlineMath math="D" /> と <InlineMath math="D'" /> は<b>線形同値</b>であるといい、<InlineMath math="D \sim D'" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-2 (直線上の主除数)">
                <p><InlineMath math="f = t^2/(t - 1)" /> では <InlineMath math="\mathrm{div}(f) = 2 [0] - [1] - [\infty]" /> である。次数は <InlineMath math="2 - 1 - 1 = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">例では、零点の位数の和と極の位数の和が一致して、次数が <InlineMath math="0" /> になりました。これは偶然ではありません。関数 <InlineMath math="f" /> を射影直線への写像とみなすと、どの値の上にも、重複を込めて同じ数の点があるのです。</p>

            <p className="leading-relaxed">次の定理がこれを正確に述べます。曲線の理論の中で、最も基本的な等式です。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (次数公式)">
                <p><InlineMath math="f \in K \setminus k" /> とする。<InlineMath math="f" /> の零点の位数の和は、拡大次数 <InlineMath math="[K : k(f)]" /> に等しい。</p>
                <BlockMath math="\sum_{\mathrm{ord}_P f > 0} \mathrm{ord}_P f = [K : k(f)]" />
                <p className="mt-2">特に <InlineMath math="\deg \mathrm{div}(f) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="B" /> を <InlineMath math="k[f]" /> の <InlineMath math="K" /> での整閉包とする。<InlineMath math="B" /> は有限生成でねじれがないので、PID <InlineMath math="k[f]" /> 上の自由加群で、階数は <InlineMath math="n = [K : k(f)]" /> である（Theorem 4.4-2）。</p>
                <p className="mt-2"><InlineMath math="f" /> の零点は、<InlineMath math="f" /> を含む <InlineMath math="B" /> の極大イデアルに対応する。実際、零点 <InlineMath math="P" /> では <InlineMath math="\mathcal{O}_P \supset B" /> で、<InlineMath math="\mathfrak{m}_P \cap B" /> が <InlineMath math="f" /> を含む。逆に、<InlineMath math="\mathfrak{m}" /> に対して <InlineMath math="B_{\mathfrak{m}}" /> は素点なので（Theorem 5.3-1）、点 <InlineMath math="P" /> の局所環である。</p>
                <p className="mt-2"><InlineMath math="B/fB" /> は <InlineMath math="n" /> 次元のアルティン環で、局所成分 <InlineMath math="B_{\mathfrak{m}}/f B_{\mathfrak{m}}" /> の直積である。<InlineMath math="B_{\mathfrak{m}}" /> は DVR なので、この成分の次元は <InlineMath math="\mathrm{ord}_P f" /> である。足して等式を得る。</p>
                <p className="mt-2">極は <InlineMath math="1/f" /> の零点で、<InlineMath math="[K : k(1/f)] = n" /> なので、次数は <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次数公式から、射影曲線の上の正則関数は定数だけであることがすぐにわかります。複素解析のリウヴィルの定理にあたる事実です。</p>

            <ContentBox type="corollary" title="Corollary 5.4-1 (正則な関数は定数)">
                <p><InlineMath math="f \in K" /> がどの点でも極をもたないならば、<InlineMath math="f \in k" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f \notin k" /> なら、零点の位数の和は <InlineMath math="[K : k(f)] \geq 1" /> で、<InlineMath math="\deg \mathrm{div}(f) = 0" /> より極がある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形系</h2>

            <p className="leading-relaxed">定数しかないのでは調べようがないので、極を許します。極の位置と位数を除数 <InlineMath math="D" /> で制限した関数の全体を考えると、有限次元のベクトル空間になります。その次元を求めることが、この後の中心的な問題です。</p>

            <ContentBox type="definition" title="Definition 5.4-3 (空間 L(D) と完備線形系)">
                <p>次の <InlineMath math="k" /> ベクトル空間を <InlineMath math="L(D)" /> とし、次元を <InlineMath math="\ell(D)" /> と書く。<InlineMath math="D" /> と線形同値な有効除数の全体 <InlineMath math="|D|" /> を<b>完備線形系</b>という。</p>
                <BlockMath math="\begin{aligned} L(D) = \{ 0 \} \cup \{ f \in K^{\times} \mid \\ \mathrm{div}(f) + D \geq 0 \} \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-3 (直線の場合)">
                <p><InlineMath math="\mathbb{P}^1" /> では、<InlineMath math="L(n [\infty])" /> は次数 <InlineMath math="n" /> 以下の多項式の全体で、<InlineMath math="\ell = n + 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">許す極を 1 つ増やすと、関数の空間は高々 <InlineMath math="1" /> 次元しか広がりません。新しい極の先頭の係数が 1 つ増えるだけだからです。この簡単な事実から、次元が次数で上から評価できます。</p>

            <ContentBox type="proposition" title="Proposition 5.4-2 (L(D) の基本的な評価)">
                <p>任意の除数 <InlineMath math="D" /> と点 <InlineMath math="P" /> について次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="\ell(D) \leq \ell(D + P) \leq \ell(D) + 1" />。</p>
                <p className="mt-2">(2) <InlineMath math="\deg D < 0" /> なら <InlineMath math="\ell(D) = 0" /> で、<InlineMath math="\deg D \geq 0" /> なら <InlineMath math="\ell(D) \leq \deg D + 1" />。</p>
                <p className="mt-2">(3) <InlineMath math="D \sim D'" /> なら <InlineMath math="\ell(D) = \ell(D')" />。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="n" /> を <InlineMath math="D" /> の <InlineMath math="P" /> の係数とし、<InlineMath math="t" /> を一意化元とする。<InlineMath math="f \mapsto (t^{n+1} f)(P)" /> は <InlineMath math="L(D + P) \to k" /> の線形写像で、核は <InlineMath math="L(D)" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="D' = D + \mathrm{div}(h)" /> なら、<InlineMath math="f \mapsto f/h" /> が同型である。</p>
                <p className="mt-2">(2) <InlineMath math="f \in L(D)" />、<InlineMath math="f \neq 0" /> なら <InlineMath math="\mathrm{div}(f) + D" /> は有効で、次数は <InlineMath math="\deg D" /> である。よって <InlineMath math="\deg D < 0" /> なら <InlineMath math="f" /> はない。<InlineMath math="\deg D \geq 0" /> で <InlineMath math="\ell(D) > 0" /> なら、<InlineMath math="D \sim D' \geq 0" /> とできる。<InlineMath math="\ell(0) = 1" />（Corollary 5.4-1）から (1) を <InlineMath math="\deg D'" /> 回使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="L(D)" /> は、有効除数の族を調べる道具でもあります。定数倍の違う関数は同じ除数を与えるので、射影空間が現れます。</p>

            <ContentBox type="example" title="Example 5.4-4 (線形系の射影空間)">
                <p><InlineMath math="f \mapsto \mathrm{div}(f) + D" /> は <InlineMath math="\mathbb{P}(L(D)) \to |D|" /> の全単射である（定数倍を除いて一意、次数公式より）。<InlineMath math="\mathbb{P}^1" /> の <InlineMath math="|n [\infty]|" /> は <InlineMath math="\mathbb{P}^n" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">除数の線形同値類は、曲線の重要な不変量です。射影直線では次数だけで決まりますが、一般の曲線ではもっと多くの類があります。</p>

            <ContentBox type="remark" title="因子類群">
                <p>除数を主除数で割った群を因子類群（ピカール群）といいます。次数により、<InlineMath math="\mathbb{P}^1" /> の因子類群は <InlineMath math="\mathbb{Z}" /> と同型です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、除数と <InlineMath math="L(D)" /> を導入し、次数公式を証明しました。次の節では、<InlineMath math="L(D)" /> の次元を正確に求めます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>除数は点の形式和で、主除数の次数は <InlineMath math="0" /> である。</li>
                    <li><InlineMath math="f" /> の零点の位数の和は <InlineMath math="[K : k(f)]" /> である。</li>
                    <li><InlineMath math="L(D)" /> の次元は <InlineMath math="\ell(D) \leq \deg D + 1" /> を満たす。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
