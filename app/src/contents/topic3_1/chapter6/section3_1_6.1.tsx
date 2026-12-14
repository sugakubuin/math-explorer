import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function DivergenceTheoremStatement() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 4 のグリーンの定理の発散形式（Proposition 4.4-2）は、平面領域の境界を通る流出量が、内部の発散の積分に等しいことを述べていました。本章では、これを空間の立体に広げたガウスの発散定理を扱います。本節では定理を述べて応用例を示し、証明に必要な補題は §6.2 で示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウスの発散定理</h2>

            <p>
                まず、定理を適用する立体の形を定めます。有界閉集合 <InlineMath math="V \subset \mathbb{R}^3" /> が、平面の有界閉領域 <InlineMath math="D" /> と <InlineMath math="D" /> 上の連続関数 <InlineMath math="\varphi_1 \le \varphi_2" /> によって
            </p>

            <BlockMath math="V = \{(x, y, z) \mid (x, y) \in D,\ \varphi_1(x, y) \le z \le \varphi_2(x, y)\}" />

            <p>
                と表され、<InlineMath math="\varphi_1, \varphi_2" /> が <InlineMath math="D" /> の内部で（有限個の区分的に滑らかな曲線を除いて）<InlineMath math="C^1" /> 級であるとき、<InlineMath math="V" /> は <InlineMath math="z" /> 方向に単純であるといいます。<InlineMath math="x" /> 方向、<InlineMath math="y" /> 方向に単純であることも、座標の役割を入れ替えて同様に定めます。以下、立体 <InlineMath math="V" /> の境界 <InlineMath math="\partial V" /> は区分的に滑らかな閉曲面であり、外向き法線で向きづけられているとします。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (ガウスの発散定理)">
                <p>有界閉領域 <InlineMath math="V \subset \mathbb{R}^3" /> が <InlineMath math="x, y, z" /> のいずれの方向にも単純であるとし、<InlineMath math="\mathbf{F}" /> を <InlineMath math="V" /> を含む開集合上の <InlineMath math="C^1" /> 級ベクトル場とする。このとき</p>
                <BlockMath math="\iint_{\partial V} \mathbf{F} \cdot d\mathbf{S} = \iiint_V \mathrm{div}\,\mathbf{F}\,dV" />
                <p className="mt-2">が成り立つ。左辺は外向き法線に関する流束である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbf{n} = (n_1, n_2, n_3)" /> を外向き単位法線とする。§6.2 で示す Lemma 6.2-1 を <InlineMath math="z" /> 方向に単純な <InlineMath math="V" /> に適用すると <InlineMath math="\displaystyle \iiint_V \partial F_3/\partial z\,dV = \iint_{\partial V} F_3 n_3\,dS" /> である。座標の役割を入れ替えた同じ議論により、<InlineMath math="x" /> 方向、<InlineMath math="y" /> 方向の単純性から <InlineMath math="\displaystyle \iiint_V \partial F_1/\partial x\,dV = \iint_{\partial V} F_1 n_1\,dS" />、<InlineMath math="\displaystyle \iiint_V \partial F_2/\partial y\,dV = \iint_{\partial V} F_2 n_2\,dS" /> を得る。3つを加えると、左辺は <InlineMath math="\displaystyle \iiint_V \mathrm{div}\,\mathbf{F}\,dV" />、右辺は <InlineMath math="\displaystyle \iint_{\partial V} \mathbf{F} \cdot \mathbf{n}\,dS" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="z" /> 方向に単純とは、大まかには、<InlineMath math="z" /> 軸に平行な直線と立体の共通部分が1つの線分になることです。球や直方体は、3つのどの方向にも単純です。</p>

            <p>
                定理の両辺を球で計算して確かめます。
            </p>

            <ContentBox type="example" title="Example 6.1-1 (球での確認)">
                <p>半径 <InlineMath math="R" /> の球 <InlineMath math="V" /> と <InlineMath math="\mathbf{F} = (x, y, z)" /> を考える。<InlineMath math="\mathrm{div}\,\mathbf{F} = 3" /> なので、右辺は <InlineMath math="3 \cdot 4\pi R^3/3 = 4\pi R^3" /> である。左辺は Example 5.4-3 で計算した球面を通る外向き流束 <InlineMath math="4\pi R^3" /> であり、両辺は一致する。</p>

            </ContentBox>

            <p>
                この定理の物理的な意味を述べておきます。
            </p>

            <ContentBox type="remark" title="湧き出しの総量と流出量">
                <p>Proposition 1.2-1 より、<InlineMath math="\mathrm{div}\,\mathbf{F}" /> は各点での単位体積あたりの湧き出しの量です。したがって右辺は <InlineMath math="V" /> 内部の湧き出しの総量であり、発散定理は「内部で湧き出した総量は、境界から正味で流れ出る量に等しい」ことを述べています。直感的には、<InlineMath math="V" /> を小さな立方体に分割すると、隣り合う立方体の共通の面では一方の流出が他方の流入になって打ち消し合い、外表面を通る流出だけが残ります。Proposition 1.2-1 の証明で得た立方体での等式を、積み上げた形です。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">計算への応用</h2>

            <p>
                発散定理を使うと、面積分を体積積分に、またはその逆に置き換えて計算を簡単にできます。
            </p>

            <ContentBox type="example" title="Example 6.1-2 (立方体での確認)">
                <p>単位立方体 <InlineMath math="V = [0, 1]^3" /> と <InlineMath math="\mathbf{F} = (x^2, y^2, z^2)" /> を考える。右辺は <InlineMath math="\mathrm{div}\,\mathbf{F} = 2(x + y + z)" /> より</p>
                <BlockMath math="\iiint_V 2(x + y + z)\,dV = 2\left(\frac{1}{2} + \frac{1}{2} + \frac{1}{2}\right) = 3" />
                <p className="mt-2">である。左辺について、面 <InlineMath math="x = 1" /> では <InlineMath math="\mathbf{n} = \mathbf{e}_1" />、<InlineMath math="F_1 = 1" /> なので流束は <InlineMath math="1" />、面 <InlineMath math="x = 0" /> では <InlineMath math="F_1 = 0" /> なので流束は <InlineMath math="0" /> である。<InlineMath math="y" />、<InlineMath math="z" /> 方向の面も同様なので、合計は <InlineMath math="3" /> となり一致する。</p>

            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>単位立方体 <InlineMath math="[0,1]^3" /> と <InlineMath math="\mathbf{F}=(x^2,y^2,z^2)" />。面 <InlineMath math="x=1" /> では <InlineMath math="F_1=1" />、面 <InlineMath math="x=0" /> では <InlineMath math="F_1=0" /> であり、流束はそれぞれ <InlineMath math="1" />、<InlineMath math="0" /> である。</>}>
                <Fig6_1_1 />
            </Figure>

            <p className="leading-relaxed">球面を通る流束も、発散定理を使って計算します。</p>

            <ContentBox type="example" title="Example 6.1-3 (球面を通る流束の計算)">
                <p><InlineMath math="\mathbf{F} = (x^3, y^3, z^3)" /> が半径 <InlineMath math="R" /> の球面を外向きに通る流束を求める。直接計算すると手間がかかるが、<InlineMath math="\mathrm{div}\,\mathbf{F} = 3(x^2 + y^2 + z^2) = 3r^2" /> なので、発散定理と球座標より</p>
                <BlockMath math="\begin{aligned} \iint_{\partial V} \mathbf{F} \cdot d\mathbf{S} &= \int_0^{2\pi}\int_0^\pi\int_0^R 3r^2 \cdot r^2\sin\phi\,dr\,d\phi\,d\theta \\ &= 3 \cdot \frac{R^5}{5} \cdot 4\pi = \frac{12\pi R^5}{5} \end{aligned}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p>
                逆に、体積を表面の面積分で表すこともできます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (流束による体積公式)">
                <p>有界閉領域 <InlineMath math="V" /> に発散定理が適用できるとき、<InlineMath math="V" /> の体積 <InlineMath math="|V|" /> は</p>
                <BlockMath math="|V| = \frac{1}{3}\iint_{\partial V} \mathbf{r} \cdot d\mathbf{S}" />
                <p className="mt-2">で与えられる。ここで <InlineMath math="\mathbf{r} = (x, y, z)" /> は位置ベクトルである。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{div}\,\mathbf{r} = 3" /> なので、発散定理より <InlineMath math="\displaystyle \iint_{\partial V} \mathbf{r} \cdot d\mathbf{S} = \iiint_V 3\,dV = 3|V|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                これは Proposition 4.3-1 の面積公式の空間版です。円柱で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.1-4 (円柱の体積)">
                <p>円柱 <InlineMath math="V = \{x^2 + y^2 \le R^2,\ 0 \le z \le H\}" /> の表面は、側面・上面・底面からなる。</p>
                <p className="mt-2">(1) 側面では外向き単位法線は <InlineMath math="(x, y, 0)/R" /> なので <InlineMath math="\mathbf{r} \cdot \mathbf{n} = (x^2 + y^2)/R = R" /> であり、側面積 <InlineMath math="2\pi RH" /> を掛けて <InlineMath math="2\pi R^2 H" /> である。</p>
                <p className="mt-2">(2) 上面 <InlineMath math="z = H" /> では <InlineMath math="\mathbf{n} = \mathbf{e}_3" />、<InlineMath math="\mathbf{r} \cdot \mathbf{n} = H" /> なので <InlineMath math="\pi R^2 H" /> である。</p>
                <p className="mt-2">(3) 底面 <InlineMath math="z = 0" /> では <InlineMath math="\mathbf{n} = -\mathbf{e}_3" />、<InlineMath math="\mathbf{r} \cdot \mathbf{n} = -z = 0" /> なので <InlineMath math="0" /> である。</p>
                <p className="mt-2">合計は <InlineMath math="3\pi R^2 H" /> であり、<InlineMath math="1/3" /> を掛けると体積 <InlineMath math="\pi R^2 H" /> を得る。</p>

            </ContentBox>

            <p className="leading-relaxed">発散定理は、面積分と体積積分のうち、計算しやすいほうを選ぶための道具でもあります。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="x, y, z" /> のどの方向にも単純な立体 <InlineMath math="V" /> と <InlineMath math="C^1" /> 級ベクトル場について、<InlineMath math="\displaystyle \iint_{\partial V} \mathbf{F} \cdot d\mathbf{S} = \iiint_V \mathrm{div}\,\mathbf{F}\,dV" /> が成り立つ（ガウスの発散定理）。</li>
                    <li>発散定理は、内部の湧き出しの総量が境界からの正味の流出量に等しいことを表す。</li>
                    <li>面積分と体積積分を相互に置き換えて計算でき、体積は <InlineMath math="\displaystyle (1/3)\iint_{\partial V} \mathbf{r} \cdot d\mathbf{S}" /> で表される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
