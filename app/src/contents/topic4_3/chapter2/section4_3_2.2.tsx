import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_1 } from '../figures/Figures';

export default function ComplexTori() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">二重周期をもつ関数は、周期の分だけ離れた点を同じものとみなした空間の上の関数と考えられます。この空間が複素トーラスです。本節では、トーラスの構造と、その間の正則写像を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">周期の分だけ離れた点を貼り合わせると、平行四辺形の向かい合う辺がつながります。できあがる曲面はドーナツの表面の形です。二重周期関数は、この曲面の上の関数にほかなりません。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">商としてのトーラス</h2>

            <ContentBox type="definition" title="Definition 2.2-1 (複素トーラス)">
                <p>格子 <InlineMath math="\Lambda" /> に対し、<InlineMath math="z - w \in \Lambda" /> のとき <InlineMath math="z \sim w" /> と定める。商空間 <InlineMath math="\mathbb{C}/\Lambda" /> を<b>複素トーラス（complex torus）</b>といい、自然な射影を <InlineMath math="\pi : \mathbb{C} \to \mathbb{C}/\Lambda" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (向かい合う辺の貼り合わせ)">
                <p><InlineMath math="\mathbb{C}/(\mathbb{Z} + i\mathbb{Z})" /> は、単位正方形の向かい合う辺を同じ向きに貼り合わせた空間である。左右を貼ると円筒になり、上下を貼るとドーナツの表面になる。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>正方形の辺の貼り合わせ。</>}>
                <Fig2_2_1 />
            </Figure>
            <p className="leading-relaxed">4-2 複素解析II の Proposition 3.1-1 で見たように、<InlineMath math="\pi" /> の局所的な逆写像が座標を与えます。その大域的な性質をまとめます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (種数1のリーマン面)">
                <p><InlineMath math="\mathbb{C}/\Lambda" /> はコンパクトリーマン面で、<InlineMath math="S^1 \times S^1" /> に同相であり、種数は <InlineMath math="1" /> である。また <InlineMath math="dz" /> は零点をもたない正則1形式を定める。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>座標変換は平行移動なので、複素構造が定まる。コンパクト性は、<InlineMath math="P_0" /> の閉包が <InlineMath math="\pi" /> で全体へ写ることによる。実線形写像 <InlineMath math="(s, t) \mapsto s\omega_1 + t\omega_2" /> は <InlineMath math="\mathbb{Z}^2" /> を <InlineMath math="\Lambda" /> に写すので、<InlineMath math="\mathbb{R}^2/\mathbb{Z}^2 = S^1 \times S^1" /> との同相を与える。したがって種数は <InlineMath math="1" /> である。座標変換 <InlineMath math="w = z + \omega" /> では <InlineMath math="dw = dz" /> なので、<InlineMath math="dz" /> は大域的に定まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">位相的にはすべてのトーラスは同じですが、複素構造は格子の形によって異なります。この違いを調べるには、正則写像を決定する必要があります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">曲面としての構造がわかったので、次は曲面の間の対応を調べます。写像を平面に持ち上げることが、解析の基本的な手段になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">トーラスの間の正則写像</h2>

            <ContentBox type="theorem" title="Theorem 2.2-2 (正則写像の形)">
                <p>正則写像 <InlineMath math="f : \mathbb{C}/\Lambda_1 \to \mathbb{C}/\Lambda_2" /> は、<InlineMath math="\alpha\Lambda_1 \subset \Lambda_2" /> を満たす <InlineMath math="\alpha \in \mathbb{C}" /> と <InlineMath math="\beta \in \mathbb{C}" /> を用いて、次の形に書ける。</p>
                <BlockMath math="f(z \bmod \Lambda_1) = \alpha z + \beta \bmod \Lambda_2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{C}" /> は単連結なので、<InlineMath math="f \circ \pi_1" /> は正則関数 <InlineMath math="F : \mathbb{C} \to \mathbb{C}" /> に持ち上がる。<InlineMath math="\omega \in \Lambda_1" /> に対し、<InlineMath math="F(z + \omega) - F(z)" /> は <InlineMath math="\Lambda_2" /> に値をとる連続関数なので定数である。微分すると <InlineMath math="F'(z + \omega) = F'(z)" /> となる。<InlineMath math="F'" /> は二重周期をもつ整関数だから有界で、リウヴィルの定理より定数 <InlineMath math="\alpha" /> である。よって <InlineMath math="F(z) = \alpha z + \beta" /> で、定数の差は <InlineMath math="\alpha\omega \in \Lambda_2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理は、正則という条件がトーラスの間の写像を非常に強く制限することを示しています。</p>

            <ContentBox type="corollary" title="Corollary 2.2-1 (同型の条件)">
                <p><InlineMath math="\mathbb{C}/\Lambda_1" /> と <InlineMath math="\mathbb{C}/\Lambda_2" /> が双正則であることは、<InlineMath math="\Lambda_2 = \alpha\Lambda_1" /> となる <InlineMath math="\alpha \ne 0" /> が存在することと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>双正則写像 <InlineMath math="f" /> とその逆写像を Theorem 2.2-2 の形に書くと、<InlineMath math="\alpha\Lambda_1 \subset \Lambda_2" /> と <InlineMath math="\alpha^{-1}\Lambda_2 \subset \Lambda_1" /> が得られる。逆に <InlineMath math="\Lambda_2 = \alpha\Lambda_1" /> なら、<InlineMath math="z \mapsto \alpha z" /> が双正則写像を与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\Lambda_2 = \alpha\Lambda_1" /> となる格子は<b>相似（homothetic）</b>であるといいます。相似は、回転と拡大で重なることを意味します。</p>

            <p className="leading-relaxed">格子の相似という幾何学的な条件が、曲面の同型という解析的な条件と一致したことになります。具体例で確かめます。</p>

            <ContentBox type="example" title="Example 2.2-2 (正方格子と六角格子)">
                <p>正方格子の最短の <InlineMath math="0" /> でないベクトルは4個、六角格子では6個である。回転と拡大は最短ベクトルの個数を保つので、2つのトーラスは同相だが双正則ではない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="平坦なトーラス">
                <p><InlineMath math="\mathbb{C}/\Lambda" /> には、平面の距離がそのまま定まります。この距離では曲率が至る所 <InlineMath math="0" /> で、空間内のドーナツの形とは異なります。複素解析の一意化定理の立場からは、種数 <InlineMath math="1" /> の面が平面を普遍被覆にもつことに対応しています。</p>
            </ContentBox>
            <p className="leading-relaxed">トーラスの正則写像は、平面の1次関数で表されました。そのため、複素構造の分類は、格子の形の分類という具体的な問題になります。この問題には、後で <InlineMath math="j" /> 不変量が答えます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>複素トーラス <InlineMath math="\mathbb{C}/\Lambda" /> は種数 <InlineMath math="1" /> のコンパクトリーマン面である（Definition 2.2-1、Theorem 2.2-1）。</li>
                    <li>トーラスの間の正則写像は、1次式 <InlineMath math="\alpha z + \beta" /> から得られる（Theorem 2.2-2）。</li>
                    <li>双正則類は、格子の相似類に対応する（Corollary 2.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
