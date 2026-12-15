import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41611 } from '../figures/Figures';

export default function ReductionTheory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">同じ判別式をもつ形式は、無限にあります。しかし、その多くは互いに同値です。各同値類から、係数がいちばん小さい代表を1つ選べれば、分類は有限の計算になります。この代表が簡約形式です。この節では、正定値の場合に、代表がただ1つ定まることを証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">簡約形式の存在と一意性</h2>

            <p className="leading-relaxed">係数が小さいという条件を、不等式で定めます。</p>

            <ContentBox type="definition" title="Definition 6.2-1 (簡約形式)">
                <p>正定値の形式 <InlineMath math="(a,b,c)" /> が次を満たすとき、<b>簡約形式</b>（reduced form）という。</p>
                <BlockMath math="|b| \leq a \leq c" />
                <p className="mt-2">さらに <InlineMath math="|b| = a" /> または <InlineMath math="a = c" /> のときは <InlineMath math="b \geq 0" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (簡約かどうか)">
                <p><InlineMath math="(2, 2, 3)" /> は簡約形式である。<InlineMath math="(13, 10, 2)" /> は <InlineMath math="a > c" /> なので簡約でない。</p>
            </ContentBox>

            <p className="leading-relaxed">条件を満たさない形式は、2つの操作で直せます。<InlineMath math="x" /> に <InlineMath math="y" /> の整数倍を加えると <InlineMath math="b" /> が <InlineMath math="2a" /> の倍数だけ変わり、<InlineMath math="x" /> と <InlineMath math="y" /> を入れ替える変換で <InlineMath math="a" /> と <InlineMath math="c" /> が交換されます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (簡約定理)">
                <p>正定値の二元二次形式は、ただ1つの簡約形式に同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在を示す。同値な形式のうち、先頭の係数 <InlineMath math="a" /> が最小のものをとる。<InlineMath math="x" /> を <InlineMath math="x + ky" /> に置き換えて <InlineMath math="|b| \leq a" /> にできる。<InlineMath math="c" /> も表現される値だから、最小性より <InlineMath math="c \geq a" /> である。<InlineMath math="a = c" /> で <InlineMath math="b < 0" /> なら、変換 <InlineMath math="(x,y) \to (-y, x)" /> で <InlineMath math="b" /> の符号を変える。<InlineMath math="b = -a" /> なら <InlineMath math="x" /> を <InlineMath math="x + y" /> にして <InlineMath math="b = a" /> とする。</p>
                <p className="mt-2">一意性を示す。簡約形式では、<InlineMath math="xy \neq 0" /> のとき <InlineMath math="f(x,y) \geq a - |b| + c" /> である。実際 <InlineMath math="|x| \geq |y|" /> なら <InlineMath math="f \geq (a - |b|) x^2 + c y^2" /> で、他の場合も同様である。よって、互いに素な組での値の小さい方から3つは、重複を込めて <InlineMath math="a" />、<InlineMath math="c" />、<InlineMath math="a - |b| + c" /> である（組 <InlineMath math="\pm(x,y)" /> は1つと数える）。同値な簡約形式は値の一致から、同じ <InlineMath math="a, c, |b|" /> をもつ。</p>
                <p className="mt-2">残るのは <InlineMath math="(a,b,c)" /> と <InlineMath math="(a,-b,c)" /> で <InlineMath math="b > 0" /> の場合である。このとき両方が簡約なので <InlineMath math="b < a < c" /> である。<InlineMath math="a < c < a - b + c" /> だから、<InlineMath math="a" /> と <InlineMath math="c" /> を表現する組は <InlineMath math="\pm(1,0)" /> と <InlineMath math="\pm(0,1)" /> に限る。行列式 <InlineMath math="1" /> の条件から変換は <InlineMath math="\pm" /> 単位行列となり、2つの形式は一致して矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の前半は、そのまま計算の手順になっています。先頭の係数より中央の係数の絶対値が大きければずらし、先頭の係数が末尾より大きければ入れ替える、という操作を繰り返します。先頭の係数は減り続けるので、この手順は必ず止まります。前の節に現れた形式で実行してみます。</p>

            <ContentBox type="example" title="Example 6.2-2 (簡約の計算)">
                <p><InlineMath math="(13, 10, 2)" /> は、入れ替えて <InlineMath math="(2, -10, 13)" />、<InlineMath math="x" /> を <InlineMath math="x + 3y" /> にして <InlineMath math="(2, 2, 1)" /> となる。もう一度入れ替えて <InlineMath math="(1, -2, 2)" />、<InlineMath math="x" /> を <InlineMath math="x + y" /> にして <InlineMath math="(1, 0, 1)" /> を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">この計算は、ユークリッドの互除法と同じように、係数を順に小さくしていきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">類数の有限性</h2>

            <p className="leading-relaxed">簡約形式の条件から、係数の大きさが判別式で抑えられます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (類数の有限性)">
                <p><InlineMath math="D < 0" /> を固定すると、判別式 <InlineMath math="D" /> の正定値形式の同値類は有限個である。簡約形式は <InlineMath math="a \leq \sqrt{|D|/3}" /> を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>簡約形式では <InlineMath math="|D| = 4ac - b^2 \geq 4a^2 - a^2 = 3 a^2" /> である。よって <InlineMath math="a" /> は有限個で、<InlineMath math="|b| \leq a" /> の <InlineMath math="b" /> も有限個、<InlineMath math="c" /> は <InlineMath math="D" /> から定まる。Theorem 6.2-1 より主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">判別式 <InlineMath math="D" /> の原始的な正定値形式の同値類の個数を<b>類数</b>（class number）といい、<InlineMath math="h(D)" /> と書きます。簡約形式を数え上げれば、類数が計算できます。</p>

            <ContentBox type="example" title="Example 6.2-3 (類数の計算)">
                <p><InlineMath math="D = -4" /> では <InlineMath math="a \leq 1" /> で、簡約形式は <InlineMath math="(1,0,1)" /> だけだから <InlineMath math="h = 1" /> である。<InlineMath math="D = -20" /> では <InlineMath math="a \leq 2" /> で、<InlineMath math="(1, 0, 5)" /> と <InlineMath math="(2, 2, 3)" /> の2つがあるから <InlineMath math="h = 2" /> である。</p>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<>判別式が負の形式に上半平面の点を対応させると、簡約形式は図の領域に入る。2点は判別式が <InlineMath math="-20" /> の2つの簡約形式である。</>}>
                <Fig41611 />
            </Figure>

            <p className="leading-relaxed">形式 <InlineMath math="(a, b, c)" /> に、方程式 <InlineMath math="a t^2 + b t + c = 0" /> の上半平面の根を対応させると、簡約の条件は、根が図の領域にあるという条件になります。類数が <InlineMath math="2" /> であることは、<InlineMath math="x^2 + 5 y^2" /> と <InlineMath math="2x^2 + 2xy + 3y^2" /> という、同じ判別式をもつが本質的に異なる2つの形式があることを意味します。</p>

            <ContentBox type="remark" title="類数問題">
                <p>類数が <InlineMath math="1" /> の負の基本判別式は、<InlineMath math="-3, -4, -7, -8, -11, -19, -43, -67, -163" /> の9個に限ります。ガウスが予想し、ヘーグナー、ベイカー、スタークによって証明されました。類数が <InlineMath math="1" /> であることは、対応する二次体の整数環で素因数分解の一意性が成り立つことを意味します。</p>
            </ContentBox>

            <p className="leading-relaxed">簡約形式の理論は、判別式が正の場合には、そのままでは成り立ちません。正の場合は、1つの同値類に複数の簡約形式が巡回的に現れ、連分数の周期と結びつきます。正定値の場合が特に扱いやすいのは、表現する値に最小値があるからです。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>簡約形式は <InlineMath math="|b| \leq a \leq c" /> で符号の条件を満たす形式である。</li>
                    <li>正定値形式は、ただ1つの簡約形式に同値である（Theorem 6.2-1）。</li>
                    <li>簡約形式の <InlineMath math="a" /> は <InlineMath math="\sqrt{|D|/3}" /> 以下で、類数は有限である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
