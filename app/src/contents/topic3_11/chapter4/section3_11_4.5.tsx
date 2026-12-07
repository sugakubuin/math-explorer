import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Pfaffian() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">交代行列（<InlineMath math="{}^t A = -A" />）の行列式は、奇数次では常に <InlineMath math="0" /> です。偶数次では、行列式がある多項式の2乗になります。本節では、その多項式であるパフィアンを、外積代数を使って定義します。以下、係数は <InlineMath math="\mathbb{R}" /> か <InlineMath math="\mathbb{C}" /> とし、<InlineMath math="e_1, \ldots, e_{2m}" /> を標準基底とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パフィアンの定義</h2>
            <p className="leading-relaxed">交代行列は、2階の交代テンソルと1対1に対応します。</p>

            <ContentBox type="definition" title="Definition 4.5-1 (パフィアン)">
                <p><InlineMath math="2m" /> 次の交代行列 <InlineMath math="A = (a_{ij})" /> に対し、次の2形式を対応させる。</p>
                <BlockMath math="\omega_A = \sum_{i < j} a_{ij}\, e_i \wedge e_j" />
                <p><InlineMath math="\omega_A" /> の <InlineMath math="m" /> 個の外積は <InlineMath math="\wedge^{2m}" /> の元なので、定数 <InlineMath math="c" /> を使って <InlineMath math="c\, e_1 \wedge \cdots \wedge e_{2m}" /> と書ける。次を満たす数 <InlineMath math="\mathrm{Pf}(A)" /> を <InlineMath math="A" /> の<b>パフィアン（Pfaffian）</b>という。</p>
                <BlockMath math="\frac{1}{m!}\, \omega_A^{\wedge m} = \mathrm{Pf}(A)\, e_1 \wedge \cdots \wedge e_{2m}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-1 (2次と4次)">
                <p><InlineMath math="m = 1" /> では <InlineMath math="\mathrm{Pf}(A) = a_{12}" /> である。<InlineMath math="m = 2" /> では、<InlineMath math="\omega_A \wedge \omega_A" /> の中で、添字が重ならない2項の積だけが残る。符号を整理すると次を得る。</p>
                <BlockMath math="\mathrm{Pf}(A) = a_{12} a_{34} - a_{13} a_{24} + a_{14} a_{23}" />
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="1/m!" /> で割るのは、<InlineMath math="m" /> 個の因子の並べ方の分が重複して現れるのを除くためです。したがって <InlineMath math="\mathrm{Pf}(A)" /> は、成分の整数係数の <InlineMath math="m" /> 次多項式です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">行列式との関係</h2>
            <p className="leading-relaxed">パフィアンの最も重要な性質は、基底の変換に対する振る舞いです。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (変換公式)">
                <p>任意の <InlineMath math="2m" /> 次行列 <InlineMath math="B" /> と交代行列 <InlineMath math="A" /> に対し、次が成り立つ。</p>
                <BlockMath math="\mathrm{Pf}(B A\, {}^t B) = \det(B)\, \mathrm{Pf}(A)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f_i = B e_i" /> とおくと、次が成り立つ。</p>
                <BlockMath math="\sum_{i<j} a_{ij}\, f_i \wedge f_j = \sum_{k < l} (B A\, {}^t B)_{kl}\, e_k \wedge e_l" />
                <p>実際、左辺は <InlineMath math="\displaystyle \frac{1}{2} \sum_{i,j} a_{ij} f_i \wedge f_j" /> であり、<InlineMath math="\displaystyle f_i = \sum_k b_{ki} e_k" /> を代入すると <InlineMath math="e_k \wedge e_l" /> の係数は <InlineMath math="\displaystyle \sum_{i,j} b_{ki} a_{ij} b_{lj} / 2" /> となる。よって左辺は <InlineMath math="\omega_{BA{}^tB}" /> である。</p>
                <p>左辺は、<InlineMath math="\omega_A" /> を <InlineMath math="B" /> が定める外積代数の準同型で写したものである。<InlineMath math="m" /> 乗をとると、<InlineMath math="e_1 \wedge \cdots \wedge e_{2m}" /> は <InlineMath math="f_1 \wedge \cdots \wedge f_{2m} = \det(B)\, e_1 \wedge \cdots \wedge e_{2m}" /> に写る。両辺の係数を比べれば主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">標準形のパフィアンを計算しておけば、行列式との関係が導けます。</p>

            <ContentBox type="example" title="Example 4.5-2 (標準形)">
                <p><InlineMath math="J" /> を、<InlineMath math="2" /> 次の交代行列で <InlineMath math="(1,2)" /> 成分が <InlineMath math="1" /> のものを対角に <InlineMath math="m" /> 個並べた行列とする。<InlineMath math="\omega_J = e_1 \wedge e_2 + \cdots + e_{2m-1} \wedge e_{2m}" /> である。2形式は互いに可換なので、<InlineMath math="\omega_J^{\wedge m} = m!\, e_1 \wedge \cdots \wedge e_{2m}" /> となり、<InlineMath math="\mathrm{Pf}(J) = 1" /> である。<InlineMath math="\det J = 1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">この標準形に帰着させると、次の定理が得られます。</p>

            <ContentBox type="theorem" title="Theorem 4.5-2 (行列式はパフィアンの2乗)">
                <p>偶数次の交代行列 <InlineMath math="A" /> について、次が成り立つ。</p>
                <BlockMath math="\det A = \mathrm{Pf}(A)^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="A" /> が正則な場合を考える。交代双線形形式 <InlineMath math="\beta(x, y) = {}^t x A y" /> は非退化である。<InlineMath math="\beta(u_1, v_1) = 1" /> となる <InlineMath math="u_1, v_1" /> をとると、この2つが張る空間の <InlineMath math="\beta" /> に関する直交補空間は2次元少なく、<InlineMath math="\beta" /> はそこでも非退化である。帰納的に基底 <InlineMath math="u_1, v_1, \ldots, u_m, v_m" /> がとれ、これを列に並べた <InlineMath math="P" /> は <InlineMath math="{}^t P A P = J" /> を満たす。<InlineMath math="B = {}^t P^{-1}" /> とおくと <InlineMath math="A = B J\, {}^t B" /> である。Theorem 4.5-1 より <InlineMath math="\mathrm{Pf}(A) = \det B" />、一方 <InlineMath math="\det A = (\det B)^2 \det J = (\det B)^2" /> である。</p>
                <p><InlineMath math="A" /> が正則でない場合も、両辺は成分の多項式であり、正則な交代行列は交代行列全体の中で稠密なので、連続性により等式が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">証明で使った稠密性は、交代行列の行列式が、成分の恒等的に <InlineMath math="0" /> でない多項式（<InlineMath math="\det J = 1" />）であることからわかります。奇数次では、<InlineMath math="\det A = \det({}^t A) = \det(-A) = -\det A" /> より行列式は <InlineMath math="0" /> です。</p>

            <ContentBox type="corollary" title="Corollary 4.5-1 (シンプレクティック行列の行列式)">
                <p><InlineMath math="{}^t M J M = J" /> を満たす行列 <InlineMath math="M" /> の行列式は <InlineMath math="1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.5-1 を <InlineMath math="B = {}^t M" />、<InlineMath math="A = J" /> に使うと <InlineMath math="\mathrm{Pf}({}^t M J M) = \det M \cdot \mathrm{Pf}(J)" /> である。左辺は <InlineMath math="\mathrm{Pf}(J) = 1" /> なので、<InlineMath math="\det M = 1" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">行列式の2乗の関係だけでは <InlineMath math="\det M = \pm 1" /> までしかわかりません。パフィアンが符号を決めます。</p>

            <ContentBox type="remark" title="幾何と数え上げに現れるパフィアン">
                <p>非退化な交代形式は、解析力学の相空間の構造（シンプレクティック形式）を与えます。曲率の2形式のパフィアンは、ガウス＝ボンネの定理を高次元に拡張する公式に現れます。組合せ論では、平面グラフの完全マッチングの個数をパフィアンで計算する方法が知られています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>パフィアンは、交代行列の2形式の外積べきの係数である。</li>
                    <li><InlineMath math="\mathrm{Pf}(BA{}^tB) = \det B \cdot \mathrm{Pf}(A)" /> が成り立つ。</li>
                    <li>偶数次の交代行列の行列式は、パフィアンの2乗である。</li>
                    <li>シンプレクティック行列の行列式は <InlineMath math="1" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
