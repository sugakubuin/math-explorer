import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConfluentHypergeometric() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">超幾何方程式の2つの確定特異点を重ねる極限をとると、より複雑な特異点が現れます。こうして得られる合流型超幾何関数は、誤差関数、ラゲール多項式、ベッセル関数などを含みます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">超幾何方程式では、3つの特異点はすべて確定特異点でした。そのうち2つを重ねると、解は無限遠で指数関数的にふるまうようになります。このような関数は、応用で非常によく現れます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">クンマー関数</h2>

            <ContentBox type="definition" title="Definition 3.5-1 (合流型超幾何関数)">
                <p><InlineMath math="c" /> は非正整数でないとする。次の整関数を<b>クンマー関数</b>（合流型超幾何関数）といい、<InlineMath math="M(a;c;z)" />、<InlineMath math="{}_1F_1(a;c;z)" />、<InlineMath math="\Phi(a,c;z)" /> などと書く。</p>
                <BlockMath math="M(a;c;z) = \sum_{n=0}^\infty\frac{(a)_n}{(c)_n\,n!}\,z^n" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (指数関数と誤差関数)">
                <p><InlineMath math="M(a;a;z) = e^z" />、<InlineMath math="M(1;2;z) = (e^z-1)/z" /> である。また <InlineMath math="e^{-t^2}" /> を項別に積分すると次を得る。</p>
                <BlockMath math="\int_0^xe^{-t^2}dt = x\,M\left(\tfrac12;\tfrac32;-x^2\right)" />
            </ContentBox>
            <p className="leading-relaxed">この関数は、超幾何関数の極限として得られます。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (合流と微分方程式)">
                <p><InlineMath math="\displaystyle M(a;c;z) = \displaystyle\lim_{b\to\infty}F(a,b;c;z/b)" /> が広義一様に成り立つ。また <InlineMath math="y = M(a;c;z)" /> は次の<b>クンマーの微分方程式</b>を満たす。</p>
                <BlockMath math="z\,y'' + (c-z)\,y' - a\,y = 0" />
                <p><InlineMath math="0" /> は確定特異点だが、<InlineMath math="\infty" /> は確定特異点でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F(a,b;c;z/b)" /> の第 <InlineMath math="n" /> 項は、<InlineMath math="M" /> の第 <InlineMath math="n" /> 項に <InlineMath math="(b)_n/b^n" /> を掛けたもので、この因子は <InlineMath math="b \to \infty" /> で <InlineMath math="1" /> に近づく。<InlineMath math="|z| < R \le |b|" /> の範囲で因子は <InlineMath math="\displaystyle \prod_{k<n}(1+k/R)" /> 以下なので、優級数があり、極限と和を交換できる。方程式は、漸化式から <InlineMath math="\theta(\theta+c-1)y = z(\theta+a)y" /> が従うことによる。<InlineMath math="t = 1/z" /> とおくと、1階の項の係数は <InlineMath math="(2-c)/t + 1/t^2" /> となり、2位の極をもつ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">超幾何方程式の特異点 <InlineMath math="z = 1" /> は、変数を <InlineMath math="z/b" /> にすると <InlineMath math="z = b" /> に移り、極限で <InlineMath math="\infty" /> と合流します。これが名前の由来です。このように確定でない特異点を<b>不確定特異点</b>といいます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">合流の操作では、パラメータ <InlineMath math="b" /> と変数の尺度を同時に動かします。級数の各項で極限をとると、<InlineMath math="b" /> を含む因子が打ち消し合い、すべての <InlineMath math="z" /> で収束する級数が残ります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">積分表示と漸近挙動</h2>

            <ContentBox type="theorem" title="Theorem 3.5-2 (積分表示とクンマー変換)">
                <p>(1) <InlineMath math="\mathrm{Re}\,c > \mathrm{Re}\,a > 0" /> のとき、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} M(a;c;z) &= \frac{\Gamma(c)}{\Gamma(a)\Gamma(c-a)} \\ &\quad\times\int_0^1e^{zt}t^{a-1}(1-t)^{c-a-1}dt \end{aligned}" />
                <p>(2) <InlineMath math="c" /> が非正整数でなければ、次の<b>クンマー変換</b>が成り立つ。</p>
                <BlockMath math="M(a;c;z) = e^z\,M(c-a;c;-z)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="e^{zt}" /> を展開して項別に積分し、Theorem 3.2-1 の証明と同じベータ関数の計算を行う。(2) まず (1) の条件のもとで、積分で <InlineMath math="t = 1-s" /> とおくと <InlineMath math="e^{z(1-s)} = e^ze^{-zs}" /> より右辺を得る。一般のパラメータでは一致の定理による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">無限遠でのふるまいは、積分表示にワトソンの補題を使って調べます。</p>

            <ContentBox type="proposition" title="Proposition 3.5-1 (大きな引数での挙動)">
                <p>実数 <InlineMath math="c > a > 0" /> に対し、<InlineMath math="x \to +\infty" /> で次が成り立つ。</p>
                <BlockMath math="M(a;c;x) \sim \frac{\Gamma(c)}{\Gamma(a)}\,e^x\,x^{a-c}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>積分表示で <InlineMath math="s = 1-t" /> とおくと</p>
                <BlockMath math="\begin{aligned} M(a;c;x) &= \frac{\Gamma(c)\,e^x}{\Gamma(a)\Gamma(c-a)} \\ &\quad\times\int_0^1e^{-xs}s^{c-a-1}(1-s)^{a-1}ds \end{aligned}" />
                <p>である。Theorem 2.2-1 を <InlineMath math="\lambda = c-a" /> として適用すると、積分の主要項は <InlineMath math="\Gamma(c-a)/x^{c-a}" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">大きな正の変数では指数的に増大し、負の方向ではべき的に変化します。方向によってふるまいがまったく異なることが、不確定特異点の特徴です。クンマー変換は、この2つの方向を結びつけます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ベッセル関数との関係</h2>
            <p className="leading-relaxed">円柱座標の問題に現れるベッセル関数は、次の級数で定まります（詳しくは第5章で扱います）。</p>
            <BlockMath math="J_\nu(z) = \sum_{m=0}^\infty \frac{(-1)^m}{m!\,\Gamma(m+\nu+1)} \left(\frac z2\right)^{2m+\nu}" />

            <ContentBox type="theorem" title="Theorem 3.5-3 (ベッセル関数のクンマー関数表示)">
                <p><InlineMath math="2\nu+1" /> が非正整数でないとき、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} J_\nu(z) &= \frac{(z/2)^\nu e^{-iz}}{\Gamma(\nu+1)} \\ &\quad\times M\left(\nu+\tfrac12;2\nu+1;2iz\right) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a = \nu+\tfrac12" />、<InlineMath math="u(x) = e^{-x/2}M(a;2a;x)" /> とおく。クンマーの方程式に代入すると、次の方程式になる。</p>
                <BlockMath math="x\,u'' + 2a\,u' - \frac x4\,u = 0" />
                <p><InlineMath math="u(0) = 1" /> の整関数解は一意で、係数を比べると次を得る。</p>
                <BlockMath math="u(x) = \sum_{m=0}^\infty\frac{x^{2m}}{16^m\,m!\,(\nu+1)_m}" />
                <p><InlineMath math="x = 2iz" /> を代入すると、右辺は <InlineMath math="\Gamma(\nu+1)(z/2)^{-\nu}J_\nu(z)" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最後に、級数が有限で切れる場合を見ます。</p>

            <ContentBox type="example" title="Example 3.5-2 (多項式になる場合)">
                <p><InlineMath math="a = -n" /> のとき <InlineMath math="M(-n;c;x)" /> は <InlineMath math="n" /> 次多項式である。たとえば <InlineMath math="M(-1;c;x) = 1 - x/c" /> となる。<InlineMath math="c = \alpha+1" /> のとき、定数倍をとったものが第4章のラゲール多項式である。</p>
            </ContentBox>
            <p className="leading-relaxed">このように、合流型超幾何関数の族は、誤差関数、多項式、ベッセル関数をまとめて含みます。次章では、多項式になる場合を、直交性という別の観点から詳しく調べます。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="水素原子の波動関数">
                <p>水素原子のシュレーディンガー方程式を球座標で変数分離すると、動径方向の方程式はクンマーの方程式に帰着します。解が遠方で増大しないためには級数が多項式で切れる必要があり、この条件からエネルギー準位が離散的になります。Proposition 3.5-1 の指数的な増大が、量子化の理由です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>クンマー関数は、超幾何関数の合流極限である（Definition 3.5-1、Theorem 3.5-1）。</li>
                    <li>積分表示から、クンマー変換と漸近挙動が得られる（Theorem 3.5-2、Proposition 3.5-1）。</li>
                    <li>ベッセル関数は合流型超幾何関数で表せる（Theorem 3.5-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
