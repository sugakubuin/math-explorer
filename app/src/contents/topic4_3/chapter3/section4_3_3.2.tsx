import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_2_1 } from '../figures/Figures';

export default function BasicPropertiesOfWeierstrassP() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed"><InlineMath math="\wp" /> の定義の級数は、補正項のために周期性が見えにくい形をしています。本節では、導関数を経由して周期性を示し、<InlineMath math="\wp" /> と <InlineMath math="\wp'" /> の零点や値の取り方を調べます。</p>

            <p className="leading-relaxed">周期性、値のとり方、半周期での様子という順に調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">導関数の級数には補正項がなく、格子の平行移動で項が入れ替わるだけです。そのため、周期性は導関数の方がずっと見やすくなります。そこから元の関数の周期性を引き出します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">偶奇性と周期性</h2>

            <ContentBox type="theorem" title="Theorem 3.2-1 (楕円関数であること)">
                <p><InlineMath math="\wp" /> は偶の楕円関数で位数 <InlineMath math="2" />、<InlineMath math="\wp'" /> は奇の楕円関数で位数 <InlineMath math="3" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Lambda = -\Lambda" /> より、定義の級数で <InlineMath math="\omega" /> を <InlineMath math="-\omega" /> に置き換えると <InlineMath math="\wp(-z) = \wp(z)" /> を得る。<InlineMath math="\wp'" /> は奇である。<InlineMath math="\displaystyle \wp'(z) = -2\sum(z - \omega)^{-3}" /> は和の添字をずらせば周期性が明らかである。よって <InlineMath math="\wp(z + \omega_j) - \wp(z)" /> は定数である。<InlineMath math="z = -\omega_j/2" /> を代入すると、偶関数性より定数は <InlineMath math="\wp(\omega_j/2) - \wp(-\omega_j/2) = 0" /> である。位数は、格子を法として極が <InlineMath math="0" /> だけで、それぞれ2位、3位であることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">位数がわかると、第3定理から値の取り方が決まります。</p>

            <p className="leading-relaxed">位数が <InlineMath math="2" /> ということは、各値をちょうど2回とるということです。偶関数なので、その2点は符号を変えた組になります。</p>

            <ContentBox type="corollary" title="Corollary 3.2-1 (同じ値をとる点)">
                <p><InlineMath math="u, v \notin \Lambda" /> に対し、<InlineMath math="\wp(u) = \wp(v)" /> であることは <InlineMath math="u \equiv \pm v \pmod{\Lambda}" /> と同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>十分性は周期性と偶関数性による。<InlineMath math="f(z) = \wp(z) - \wp(v)" /> は位数 <InlineMath math="2" /> なので、零点は2個である。<InlineMath math="\pm v" /> は零点であり、<InlineMath math="v \not\equiv -v" /> ならこれで尽きる。<InlineMath math="v \equiv -v" /> のときは <InlineMath math="\wp'(v) = 0" /> となるので <InlineMath math="v" /> が2位の零点で、やはりこれで尽きる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この系を、値の側から読み直してみます。</p>

            <p className="leading-relaxed">図に描くと、平行四辺形の中心について対称な2点が、同じ値をもつ組になります。この対称性を念頭に置いて、特別な点を調べます。</p>

            <ContentBox type="example" title="Example 3.2-1 (値の分布)">
                <p>基本周期平行四辺形で、<InlineMath math="\wp" /> は各値 <InlineMath math="c \in \mathbb{C}" /> を重複度を込めて2回とる。多くの <InlineMath math="c" /> では相異なる2点 <InlineMath math="\pm v" /> である。2点が重なる値は有限個しかない。</p>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<>正方格子での <InlineMath math="\wp" /> の値の分布。</>}>
                <Fig3_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">同じ値をとる点の組がわかりました。組の2点が一致する特別な点があります。そこでは関数の様子が変わります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">半周期</h2>
            <p className="leading-relaxed">2点 <InlineMath math="v" /> と <InlineMath math="-v" /> が重なるのは、<InlineMath math="2v \in \Lambda" /> のときです。<InlineMath math="\omega_3 = \omega_1 + \omega_2" /> とおくと、そのような <InlineMath math="0" /> でない類は <InlineMath math="\omega_1/2, \omega_2/2, \omega_3/2" /> の3つです。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (半周期の値)">
                <p>3つの点を<b>半周期</b>といい、そこでの値を次で表す。</p>
                <BlockMath math="e_j = \wp\left(\frac{\omega_j}{2}\right) \quad (j = 1, 2, 3)" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-2 (正方格子)">
                <p><InlineMath math="\Lambda = \mathbb{Z} + i\mathbb{Z}" /> では <InlineMath math="i\Lambda = \Lambda" /> なので <InlineMath math="\wp(iz) = -\wp(z)" /> である。したがって <InlineMath math="e_2 = \wp(i/2) = -e_1" /> となる。また <InlineMath math="(1+i)/2" /> を <InlineMath math="i" /> 倍すると法 <InlineMath math="\Lambda" /> で自分自身に戻るので、<InlineMath math="e_3 = -e_3 = 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">半周期の値は、格子の情報を3つの数にまとめたものです。これらが後で3次式の根として現れます。</p>

            <p className="leading-relaxed">この3つの値は、以降の理論の要になります。</p>

            <ContentBox type="theorem" title={<span>Theorem 3.2-2 (<InlineMath math="\wp'" /> の零点)</span>}>
                <p><InlineMath math="\wp'" /> の零点は、格子を法として3つの半周期だけで、それぞれ1位である。また <InlineMath math="e_1, e_2, e_3" /> は互いに異なる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\wp'" /> は奇の周期関数なので、<InlineMath math="\wp'(\omega_j/2) = \wp'(-\omega_j/2) = -\wp'(\omega_j/2)" /> より <InlineMath math="0" /> である。位数は <InlineMath math="3" /> だから、零点はこの3点で尽き、すべて1位である。<InlineMath math="\wp - e_j" /> は <InlineMath math="\omega_j/2" /> に2位の零点をもち、位数が <InlineMath math="2" /> なので他に零点をもたない。よって <InlineMath math="k \ne j" /> では <InlineMath math="e_k \ne e_j" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これより、<InlineMath math="\wp" /> が定める球面への写像の分岐の様子がわかります。</p>

            <p className="leading-relaxed">位数と零点の情報がそろったので、写像としての全体像が描けます。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (2重被覆)">
                <p><InlineMath math="\wp : \mathbb{C}/\Lambda \to \hat{\mathbb{C}}" /> は次数 <InlineMath math="2" /> の分岐被覆で、分岐値は <InlineMath math="e_1, e_2, e_3, \infty" /> の4点である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>位数 <InlineMath math="2" /> なので次数は <InlineMath math="2" /> である。分岐点は <InlineMath math="\wp'" /> の零点である3つの半周期と、2位の極 <InlineMath math="0" /> である。リーマン＝フルヴィッツの公式の値 <InlineMath math="0 = 2\cdot(-2) + 4" /> とも合う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="楕円曲線との関係">
                <p>種数 <InlineMath math="1" /> の面が、4点で分岐する球面の2重被覆として現れました。これは <InlineMath math="y^2 = (x - e_1)(x - e_2)(x - e_3)" /> のリーマン面の構造そのものです。実際に <InlineMath math="x = \wp" />、<InlineMath math="y = \wp'/2" /> がこの式を満たすことを、3.4節で示します。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\wp" /> は各値をちょうど2回とる関数で、3つの半周期の値が特別な役割をもつことがわかりました。次節では、原点の近くの展開を調べます。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\wp" /> は位数 <InlineMath math="2" /> の偶楕円関数、<InlineMath math="\wp'" /> は位数 <InlineMath math="3" /> の奇楕円関数である（Theorem 3.2-1）。</li>
                    <li><InlineMath math="\wp(u) = \wp(v)" /> は <InlineMath math="u \equiv \pm v" /> と同値である（Corollary 3.2-1）。</li>
                    <li><InlineMath math="\wp'" /> の零点は3つの半周期で、<InlineMath math="e_1, e_2, e_3" /> は相異なる（Definition 3.2-1、Theorem 3.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
