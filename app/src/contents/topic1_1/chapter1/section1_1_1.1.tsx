import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1 } from '../figures/Figures';

export default function VectorDefinition() {
    return (
        <section className="space-y-12">
            {/* Introduction */}
            <div className="prose prose-slate dark:prose-invert max-w-none">
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">
                    はじめに
                </p>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6 border-b-2 border-slate-200 dark:border-slate-700 pb-2">
                    線形代数学とはどのような学問か
                </h2>
                <p className="leading-relaxed">
                    線形代数学（Linear Algebra）は、<strong>ベクトル</strong>と<strong>行列</strong>を中心とした数学の一分野です。
                    「線形（linear）」とは、大雑把にいえば<em>まっすぐ・比例的</em>であることを意味します。
                    この学問では、そのような「まっすぐな」構造を持つ対象を系統的に扱う道具立てを整えます。
                </p>

                {/* Column Box */}
                <ContentBox type="column" title="なぜ線形代数を学ぶのか">
                    <p>
                        線形代数は、数学のほぼあらゆる分野の土台となります。
                        たとえば微分方程式を解くとき、最小二乗法で実験データを近似するとき、
                        コンピュータグラフィクスで3次元物体を回転させるとき、
                        機械学習でニューラルネットワークを設計するとき——
                        いずれの場面でもベクトルと行列の言葉が不可欠です。
                        「高校数学の延長」と侮らず、本腰を入れて取り組む価値のある分野です。
                    </p>
                </ContentBox>

                <p className="leading-relaxed">
                    高校では2次元・3次元の幾何ベクトル（矢印）を学んだはずです。
                    大学の線形代数では、まずその計算技術を確かなものにし、
                    やがて「<InlineMath math="n" /> 次元のベクトル」「行列による変換」「固有値・固有ベクトル」
                    といった概念へと歩を進めます。
                </p>
                <p className="leading-relaxed">
                    本章ではその出発点として、<strong><InlineMath math="\mathbb{R}^n" /> のベクトル</strong>（実数成分を <InlineMath math="n" /> 個並べたもの）を定義し、
                    演算の仕方と幾何学的な意味を丁寧に確認します。
                </p>
            </div>

            {/* divider */}
            <hr className="border-slate-200 dark:border-slate-800" />

            {/* 1.1 Definition */}
            <div className="prose prose-slate dark:prose-invert max-w-none">
                <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-700 pb-2">
                    ベクトルとは何か
                </h2>
                <p className="leading-relaxed">
                    高校では「大きさと向きを持つ量」としてベクトルを導入しました。
                    大学の線形代数では、これをより一般的な形——<strong>実数を縦に並べたもの</strong>——として再定義します。
                </p>

                {/* Definition 1.1-1: n-dim vector */}
                <ContentBox type="definition" title="Definition 1.1-1 （n 次元実ベクトル）">
                    <p className="mb-4">
                        <InlineMath math="n" /> 個の実数 <InlineMath math="a_1, a_2, \ldots, a_n \in \mathbb{R}" /> を縦に並べたもの
                    </p>
                    <BlockMath math="\mathbf{a} = \begin{pmatrix} a_1 \\ a_2 \\ \vdots \\ a_n \end{pmatrix}" />
                    <p className="mt-4">
                        を<strong><InlineMath math="n" /> 次元（実）列ベクトル</strong>という。
                        各 <InlineMath math="a_i" /> をベクトルの<strong>第 <InlineMath math="i" /> 成分</strong>（component）と呼ぶ。
                        <InlineMath math="n" /> 次元列ベクトル全体の集合を <InlineMath math="\mathbb{R}^n" /> と書く。
                    </p>
                </ContentBox>

                <p className="leading-relaxed">
                    高校で習った「矢印」のベクトルは <InlineMath math="n=2" /> や <InlineMath math="n=3" /> の場合に対応します。
                    定義に登場した記号をまとめておきます。
                </p>

                {/* Symbol Table */}
                <ul className="list-disc list-inside space-y-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md p-4 my-6 text-sm">
                    <li><strong className="font-serif text-amber-600 dark:text-amber-400 text-base mr-2"><InlineMath math="\mathbb{R}" /></strong> 実数全体の集合。</li>
                    <li><strong className="font-serif text-amber-600 dark:text-amber-400 text-base mr-2"><InlineMath math="\mathbb{R}^n" /></strong> <InlineMath math="n" /> 次元列ベクトル全体の集合。<InlineMath math="n=2" /> のとき平面、<InlineMath math="n=3" /> のとき空間に対応する。</li>
                    <li><strong className="font-serif text-amber-600 dark:text-amber-400 text-base mr-2"><InlineMath math="a_i" /></strong> ベクトル <InlineMath math="\mathbf{a}" /> の第 <InlineMath math="i" /> 成分。</li>
                </ul>

                {/* Example 1.1-1 */}
                <ContentBox type="example" title="Example 1.1-1">
                    <p className="mb-2">以下はいずれも列ベクトルの例です。</p>
                    {/* PC/Tablet: 改行なし */}
                    <div className="hidden md:block">
                        <BlockMath math="\mathbf{a} = \begin{pmatrix} 3 \\ -1 \end{pmatrix} \in \mathbb{R}^2, \qquad \mathbf{b} = \begin{pmatrix} 1 \\ 0 \\ -2 \end{pmatrix} \in \mathbb{R}^3, \qquad \mathbf{c} = \begin{pmatrix} 2 \\ 5 \\ 0 \\ -3 \end{pmatrix} \in \mathbb{R}^4." />
                    </div>
                    {/* Mobile: 改行あり */}
                    <div className="block md:hidden overflow-x-auto">
                        <BlockMath math="\begin{aligned} \mathbf{a} &= \begin{pmatrix} 3 \\ -1 \end{pmatrix} \in \mathbb{R}^2, \\ \mathbf{b} &= \begin{pmatrix} 1 \\ 0 \\ -2 \end{pmatrix} \in \mathbb{R}^3, \\ \mathbf{c} &= \begin{pmatrix} 2 \\ 5 \\ 0 \\ -3 \end{pmatrix} \in \mathbb{R}^4. \end{aligned}" />
                    </div>
                    <p className="mt-4">
                        <InlineMath math="\mathbf{a}" /> は第1成分が <InlineMath math="3" />、第2成分が <InlineMath math="-1" /> の2次元ベクトルです。<br />
                        <InlineMath math="\mathbf{c}" /> のような4次元以上のベクトルは「矢印」として図示できませんが、定義は全く同様に成立します。
                    </p>
                </ContentBox>

                {/* Remark: Row Vectors */}
                <ContentBox type="remark" title="Remark （行ベクトル）">
                    <p>
                        成分を<em>横</em>に並べたものを<strong>行ベクトル</strong>といいます：
                    </p>
                    <BlockMath math="\mathbf{a}^\top = \begin{pmatrix} a_1 & a_2 & \cdots & a_n \end{pmatrix}." />
                    <p>
                        本テキストでは特に断りがない限り「ベクトル」は<strong>列ベクトル</strong>を指します。
                        記号 <InlineMath math="\top" /> は転置（transpose）を表し、列ベクトルを行ベクトルに変換します。転置については Chapter 2 で詳しく扱います。
                    </p>
                </ContentBox>

                {/* Definition 1.1-2: Zero Vector */}
                <p className="leading-relaxed">次に、成分がすべて <InlineMath math="0" /> の特別なベクトルに名前を付けます。数の <InlineMath math="0" /> は、足しても相手を変えない数でした。同じ役割を果たすベクトルがあると、次節で定める和の計算規則や、方程式の解を述べるときに便利です。矢印として見れば、始点と終点が一致した、長さも向きも持たないベクトルにあたります。</p>

                <ContentBox type="definition" title="Definition 1.1-2 （零ベクトル）">
                    <p className="mb-2">全成分が <InlineMath math="0" /> のベクトル</p>
                    <BlockMath math="\mathbf{0} = \begin{pmatrix} 0 \\ 0 \\ \vdots \\ 0 \end{pmatrix}" />
                    <p className="mt-2">を<strong>零ベクトル</strong>（zero vector）という。</p>
                </ContentBox>

                <hr className="border-slate-200 dark:border-slate-800 my-10" />

                <h3 className="text-lg font-bold text-slate-800 dark:text-white mt-10 mb-4">ベクトルの相等</h3>
                <p>2つのベクトルが「等しい」とはどういう意味かを明確にしておきます。</p>

                {/* Definition 1.1-3: Equality */}
                <ContentBox type="definition" title="Definition 1.1-3 （ベクトルの相等）">
                    <p>
                        <InlineMath math="\mathbf{a}, \mathbf{b} \in \mathbb{R}^n" /> に対し、
                        <strong>全ての</strong> <InlineMath math="i = 1, 2, \ldots, n" /> について
                    </p>
                    <BlockMath math="a_i = b_i" />
                    <p>
                        が成り立つとき、<InlineMath math="\mathbf{a} = \mathbf{b}" /> と書き、
                        <InlineMath math="\mathbf{a}" /> と <InlineMath math="\mathbf{b}" /> は<strong>等しい</strong>という。
                    </p>
                </ContentBox>

                {/* Example 1.1-2 */}
                <ContentBox type="example" title="Example 1.1-2">
                    <p className="mb-2">次の等式が成り立つように実数 <InlineMath math="x, y" /> を定めよ。</p>
                    <BlockMath math="\begin{pmatrix} x + y \\ 2x - y \end{pmatrix} = \begin{pmatrix} 5 \\ 1 \end{pmatrix}" />
                    <p className="mt-4 font-bold">解.</p>
                    <p>Definition 1.1-3 より成分ごとに等式が成立すればよいので、</p>
                    <BlockMath math="x + y = 5, \qquad 2x - y = 1." />
                    <p>2式を足すと <InlineMath math="3x = 6" />、したがって <InlineMath math="x = 2, \ y = 3" />。</p>
                </ContentBox>

                <hr className="border-slate-200 dark:border-slate-800 my-10" />

                <h3 className="text-lg font-bold text-slate-800 dark:text-white mt-10 mb-4">
                    <InlineMath math="\mathbb{R}^2" /> における幾何学的解釈
                </h3>
                <p>
                    <InlineMath math="n=2" /> の場合、ベクトル <InlineMath math="\mathbf{a} = \begin{pmatrix}a_1 \\ a_2\end{pmatrix}" /> は平面上の点 <InlineMath math="(a_1, a_2)" /> または
                    原点からその点へ向かう<strong>矢印</strong>として解釈できます。
                </p>

                <Figure label="Figure 1.1-1" caption={<>平面上のベクトル <InlineMath math="\mathbf{a}" /> と成分。第1成分が <InlineMath math="x" /> 方向、第2成分が <InlineMath math="y" /> 方向の変位を表す。</>}>
                    <Fig1_1_1 />
                </Figure>

                <p className="leading-relaxed">矢印の始点について、注意しておきます。</p>

                {/* Remark: Arbitrary Origin */}
                <ContentBox type="remark" title="Remark （矢印の始点は任意）">
                    <p>
                        ベクトルは<em>向きと大きさのみ</em>で決まります。したがって、矢印の始点を原点に置く必要はなく、
                        平行移動しても同じベクトルを表します。これはベクトルの「自由さ」を表す重要な性質です。
                        ただし本テキストでは計算を明快にするため、原点始点の表示を標準とします。
                    </p>
                </ContentBox>

                <hr className="border-slate-200 dark:border-slate-800 my-10" />

                {/* Summary */}
                <ContentBox type="remark" title="§1.1 のまとめ">
                    <p className="mb-2">この節で学んだことを振り返ります。</p>
                    <ul className="list-disc list-inside space-y-1">
                        <li><InlineMath math="n" /> 次元列ベクトルは、<InlineMath math="n" /> 個の実数を縦に並べたものです（Definition 1.1-1）。</li>
                        <li>全成分が <InlineMath math="0" /> のベクトルを零ベクトル <InlineMath math="\mathbf{0}" /> と呼びます（Definition 1.1-2）。</li>
                        <li>2つのベクトルが等しいとは、全成分が一致することを意味します（Definition 1.1-3）。</li>
                        <li><InlineMath math="n=2,3" /> では、ベクトルを平面・空間上の矢印として視覚化できます。</li>
                    </ul>
                </ContentBox>
            </div>
        </section>
    );
}
