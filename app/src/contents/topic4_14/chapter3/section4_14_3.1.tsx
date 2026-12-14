import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4146 } from '../figures/Figures';

export default function Content4_14_3_1() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">この章の目標は、回転の群を二重に覆う群、スピン群を作ることです。その出発点は、回転を含む直交群を、もっとも単純な変換に分解することです。もっとも単純な直交変換は、ある超平面に関する折り返し、すなわち鏡映です。</p>

            <p className="leading-relaxed">鏡映が大切なのは、直交変換がすべて鏡映の積で書けるからです。しかも次の節で見るように、鏡映はクリフォード代数の中で、ベクトルを使った掛け算として表せます。二つの事実を組み合わせると、直交変換がクリフォード代数の元で表されることになります。</p>

            <p className="leading-relaxed">この章でも <InlineMath math="K" /> は標数が <InlineMath math="2" /> でない体とし、<InlineMath math="(V, q)" /> は <InlineMath math="n" /> 次元の非退化な二次空間とします。非退化性は、直交補空間をとる操作がうまく働くために必要です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">鏡映</h2>

            <p className="leading-relaxed">直交変換の行列式は <InlineMath math="\pm 1" /> です。<InlineMath math="B(gx, gy) = B(x, y)" /> を行列で書くと <InlineMath math="{}^t g \, G g = G" />（<InlineMath math="G" /> は <InlineMath math="B" /> の行列で正則）となり、行列式をとると <InlineMath math="(\det g)^2 = 1" /> となるからです。行列式が <InlineMath math="1" /> の元の全体を<b>特殊直交群</b>（special orthogonal group）<InlineMath math="SO(V, q)" /> といいます。<InlineMath math="\mathbb{R}^n" /> に標準の二次形式を入れた場合は、<InlineMath math="O(n)" />、<InlineMath math="SO(n)" /> と書きます。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (鏡映)">
                <p><InlineMath math="v \in V" /> が <InlineMath math="q(v) \neq 0" /> を満たすとき、</p>
                <BlockMath math="r_v(x) = x - \frac{2 B(x, v)}{q(v)} v" />
                <p className="mt-2">で定まる線形写像 <InlineMath math="r_v : V \to V" /> を、<InlineMath math="v" /> に関する<b>鏡映</b>（reflection）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (平面の鏡映)">
                <p><InlineMath math="V = \mathbb{R}^2" />、<InlineMath math="q(x) = x_1^2 + x_2^2" />、<InlineMath math="v = (1, 0)" /> とすると</p>
                <BlockMath math="r_v(x_1, x_2) = (-x_1, x_2)" />
                <p className="mt-2">である。これは第2軸に関する折り返しである。</p>
            </ContentBox>

            <p className="leading-relaxed">鏡映の基本的な性質をまとめます。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (鏡映の性質)">
                <p>鏡映 <InlineMath math="r_v" /> は、次を満たす。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="r_v \in O(V, q)" /> であり、<InlineMath math="r_v^2 = \mathrm{id}" /> である。</li>
                    <li><InlineMath math="r_v(v) = -v" /> であり、<InlineMath math="v^{\perp}" /> の元を固定する。</li>
                    <li><InlineMath math="\det r_v = -1" /> である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第2の主張は定義式に代入すれば分かる。<InlineMath math="q(v) \neq 0" /> だから <InlineMath math="V = Kv \oplus v^{\perp}" /> であり、<InlineMath math="r_v" /> は <InlineMath math="Kv" /> 上で <InlineMath math="-1" /> 倍、<InlineMath math="v^{\perp}" /> 上で恒等写像である。二つの部分は直交するので <InlineMath math="r_v" /> は <InlineMath math="q" /> を保ち、<InlineMath math="r_v^2 = \mathrm{id}" />、<InlineMath math="\det r_v = -1" /> も従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">平面の場合に、鏡映と回転の関係を図で見ておきます。</p>

            <Figure label="Figure 3.1-1" caption={<>左：鏡映 <InlineMath math="r_v" /> は <InlineMath math="v" /> に直交する直線で折り返す。右：角度 <InlineMath math="\theta" /> で交わる2直線で続けて折り返すと、角度 <InlineMath math="2 \theta" /> の回転になる</>}>
                <Fig4146 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">カルタン＝デュドネの定理</h2>

            <p className="leading-relaxed">任意の直交変換が鏡映の積になることを示します。鍵となるのは、同じ長さの二つのベクトルは、鏡映を使って互いに移し合える、という事実です。</p>

            <ContentBox type="lemma" title="Lemma 3.1-1 (同じ長さのベクトルを移し合う)">
                <p><InlineMath math="x, y \in V" /> が <InlineMath math="q(x) = q(y) \neq 0" /> を満たすならば、<InlineMath math="r_{x-y}(x) = y" /> であるか、または <InlineMath math="r_{x+y}(x) = -y" /> である。それぞれ、対応する鏡映が定義できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="q(x-y) + q(x+y) = 4 q(x) \neq 0" /> だから、どちらかは <InlineMath math="0" /> でない。<InlineMath math="q(x-y) \neq 0" /> のとき、<InlineMath math="q(x-y) = 2 B(x, x-y)" /> なので <InlineMath math="r_{x-y}(x) = x - (x-y) = y" /> である。<InlineMath math="q(x+y) \neq 0" /> のとき、同様に <InlineMath math="r_{x+y}(x) = -y" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題の2つの場合を使い分ければ、どんな直交変換も、鏡映を掛けるごとに固定するベクトルを1本ずつ増やしていけます。次元を1つ下げる操作を繰り返すので、帰納法の形で書くのが自然です。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (カルタン＝デュドネの定理)">
                <p><InlineMath math="n" /> 次元の非退化な二次空間の任意の <InlineMath math="g \in O(V, q)" /> は、高々 <InlineMath math="2n" /> 個の鏡映の積で表される。<InlineMath math="q" /> が実数体上の正定値ならば、高々 <InlineMath math="n" /> 個でよい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次元に関する帰納法を使う。<InlineMath math="q(e) \neq 0" /> である <InlineMath math="e" /> をとる。補題を <InlineMath math="ge" /> と <InlineMath math="e" /> に適用すると、高々2個の鏡映の積 <InlineMath math="h" /> で <InlineMath math="h g e = e" /> となる。実際、<InlineMath math="r_{ge - e}" /> が定義できればそれを使い、できなければ <InlineMath math="r_e r_{ge+e}" /> を使う。</p>
                <p className="mt-2"><InlineMath math="hg" /> は <InlineMath math="e" /> を固定するので <InlineMath math="e^{\perp}" /> を保つ。<InlineMath math="e^{\perp}" /> は非退化で次元が <InlineMath math="n-1" /> だから、帰納法の仮定で <InlineMath math="hg" /> の制限は鏡映の積になる。<InlineMath math="e^{\perp}" /> の鏡映は、<InlineMath math="e" /> を固定する <InlineMath math="V" /> の鏡映である。<InlineMath math="g = h^{-1} (hg)" /> より、個数は高々 <InlineMath math="2 + 2(n-1) = 2n" /> である。</p>
                <p className="mt-2">正定値の場合は、<InlineMath math="ge \neq e" /> ならば <InlineMath math="q(ge - e) > 0" /> なので、各段階で1個の鏡映で足りる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">行列式を考えると、鏡映の個数の偶奇が決まります。<InlineMath math="g \in SO(V, q)" /> ならば、<InlineMath math="g" /> は偶数個の鏡映の積です。このことは、次の節でスピン群を定義するときに使います。</p>

            <ContentBox type="remark" title="個数の最良の評価">
                <p>実は、一般の体の非退化な二次空間でも、高々 <InlineMath math="n" /> 個の鏡映で足りることが知られています。証明には、<InlineMath math="ge - e" /> の値が <InlineMath math="0" /> になる場合を丁寧に扱う必要があります。以降の議論には、鏡映の積で書けることと、その偶奇だけを使うので、ここでは <InlineMath math="2n" /> の評価で十分です。</p>
            </ContentBox>

            <p className="leading-relaxed">これで、直交群の生成元が分かりました。次の節では、これらの生成元をクリフォード代数の元で実現します。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>鏡映 <InlineMath math="r_v" /> は、<InlineMath math="q(v) \neq 0" /> のベクトル <InlineMath math="v" /> で定まる行列式 <InlineMath math="-1" /> の直交変換である。</li>
                    <li>任意の直交変換は鏡映の積で表される（カルタン＝デュドネの定理）。</li>
                    <li><InlineMath math="SO(V, q)" /> の元は、偶数個の鏡映の積である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
