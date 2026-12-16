import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig1_5_1 } from '../figures/Figures';

export default function SumsAndDirectSums() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                既存の部分空間を組み合わせて、新しい部分空間を作る方法について考えます。
                集合論における「積（共通部分）」や「和（和集合）」の概念を部分空間に適用するとどうなるのか、そして「直和」という重要な概念を見ていきます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 共通部分と和空間
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">共通部分と和空間</h2>

            <p className="leading-relaxed">
                部分空間が2つ与えられたとき、そこから新しい部分空間をつくる自然な方法が2つあります。1つは両方に共通するベクトルを集めること、もう1つは両方のベクトルを足し合わせて得られるベクトルを集めることです。後者は集合としての和集合とは異なる点に注意が必要です。
            </p>

            <ContentBox type="definition" title="Definition 1.5-1 （部分空間の共通部分と和空間）">
                <p>
                    ベクトル空間 <InlineMath math="V" /> の2つの部分空間 <InlineMath math="W_1, W_2" /> について：
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li>
                        <b>共通部分 (Intersection) <InlineMath math="W_1 \cap W_2" />：</b><br />
                        両方に属するベクトル全体の集合。<br />
                        <InlineMath math="W_1 \cap W_2 = \{ \boldsymbol{x} \in V \mid \boldsymbol{x} \in W_1 \text{ かつ } \boldsymbol{x} \in W_2 \}" />
                    </li>
                    <li>
                        <b>和空間 (Sum space) <InlineMath math="W_1 + W_2" />：</b><br />
                        それぞれの空間から1つずつ持ってきたベクトルの「和」として表せるベクトル全体の集合。<br />
                        <InlineMath math="W_1 + W_2 = \{ \boldsymbol{x}_1 + \boldsymbol{x}_2 \mid \boldsymbol{x}_1 \in W_1, \boldsymbol{x}_2 \in W_2 \}" />
                    </li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.5-1 （<InlineMath math="\mathbb{R}^3" /> の2つの平面）</span>}>
                <p><InlineMath math="\mathbb{R}^3" /> の <InlineMath math="xy" /> 平面 <InlineMath math="U=\{(a,b,0)\}" /> と <InlineMath math="yz" /> 平面 <InlineMath math="W=\{(0,b,c)\}" /> を考える。共通部分は <InlineMath math="U\cap W=\{(0,b,0)\}" />（<InlineMath math="y" /> 軸）である。また任意の <InlineMath math="(a,b,c)" /> は <InlineMath math="(a,b,0)+(0,0,c)" /> と <InlineMath math="U" /> の元と <InlineMath math="W" /> の元の和で書けるので、<InlineMath math="U+W=\mathbb{R}^3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 1.5-1 では、共通部分も和空間もやはり部分空間になっていました。この事実は一般に成り立ちます。一方で、和集合は部分空間になるとは限りません。
            </p>


            <ContentBox type="proposition" title="Proposition 1.5-1 （共通部分と和空間は部分空間になる）">
                <p>
                    <InlineMath math="W_1, W_2" /> が部分空間ならば、その共通部分 <InlineMath math="W_1 \cap W_2" /> および和空間 <InlineMath math="W_1 + W_2" /> もまた <InlineMath math="V" /> の部分空間となる。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                まず共通部分、次に和空間について、Theorem 1.3-1 の3条件を確かめます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p className="font-bold">共通部分 <InlineMath math="W_1 \cap W_2" /> の証明：</p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li><InlineMath math="W_1, W_2" /> は部分空間なので、ともに零ベクトル <InlineMath math="\boldsymbol{0}" /> を含む。よって <InlineMath math="\boldsymbol{0} \in W_1 \cap W_2" />。</li>
                    <li><InlineMath math="\boldsymbol{x}, \boldsymbol{y} \in W_1 \cap W_2" /> とすると、<InlineMath math="\boldsymbol{x}, \boldsymbol{y}" /> は <InlineMath math="W_1" /> にも <InlineMath math="W_2" /> にも属する。<InlineMath math="W_1, W_2" /> は部分空間であり和について閉じているため、<InlineMath math="\boldsymbol{x} + \boldsymbol{y} \in W_1" /> かつ <InlineMath math="\boldsymbol{x} + \boldsymbol{y} \in W_2" />。よって <InlineMath math="\boldsymbol{x} + \boldsymbol{y} \in W_1 \cap W_2" />。</li>
                    <li>同様に、スカラー <InlineMath math="c" /> と <InlineMath math="\boldsymbol{x} \in W_1 \cap W_2" /> について <InlineMath math="c\boldsymbol{x} \in W_1" /> かつ <InlineMath math="c\boldsymbol{x} \in W_2" /> となるため、<InlineMath math="c\boldsymbol{x} \in W_1 \cap W_2" />。</li>
                </ol>
                <p className="mt-2">以上より <InlineMath math="W_1 \cap W_2" /> は部分空間である。</p>

                <p className="font-bold mt-4">和空間 <InlineMath math="W_1 + W_2" /> の証明：</p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li><InlineMath math="\boldsymbol{0} \in W_1" /> かつ <InlineMath math="\boldsymbol{0} \in W_2" /> であり、<InlineMath math="\boldsymbol{0} = \boldsymbol{0} + \boldsymbol{0}" /> と表せるため <InlineMath math="\boldsymbol{0} \in W_1 + W_2" />。</li>
                    <li><InlineMath math="\boldsymbol{x}, \boldsymbol{y} \in W_1 + W_2" /> とすると、<InlineMath math="\boldsymbol{x} = \boldsymbol{x}_1 + \boldsymbol{x}_2" />、<InlineMath math="\boldsymbol{y} = \boldsymbol{y}_1 + \boldsymbol{y}_2" /> （ただし <InlineMath math="\boldsymbol{x}_1, \boldsymbol{y}_1 \in W_1" />、<InlineMath math="\boldsymbol{x}_2, \boldsymbol{y}_2 \in W_2" />）と書ける。和をとると <InlineMath math="\boldsymbol{x} + \boldsymbol{y} = (\boldsymbol{x}_1 + \boldsymbol{y}_1) + (\boldsymbol{x}_2 + \boldsymbol{y}_2)" />。<InlineMath math="W_1" /> と <InlineMath math="W_2" /> は和について閉じているため、第1項は <InlineMath math="W_1" />、第2項は <InlineMath math="W_2" /> に属する。よって <InlineMath math="\boldsymbol{x} + \boldsymbol{y} \in W_1 + W_2" />。</li>
                    <li>スカラー <InlineMath math="c" /> について <InlineMath math="c\boldsymbol{x} = c(\boldsymbol{x}_1 + \boldsymbol{x}_2) = c\boldsymbol{x}_1 + c\boldsymbol{x}_2" />。<InlineMath math="W_1, W_2" /> はスカラー倍について閉じているため <InlineMath math="c\boldsymbol{x} \in W_1 + W_2" />。</li>
                </ol>
                <p className="mt-2">以上より <InlineMath math="W_1 + W_2" /> も部分空間である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                和集合が部分空間にならないのは、両方の空間から1つずつ取ったベクトルの和が、どちらの空間にも入らないことがあるからです。和集合を含む最小の部分空間が和空間になります。具体的な例で確かめましょう。
            </p>


            <ContentBox type="example" title="Example 1.5-2 （和集合は部分空間でない）">
                <p><InlineMath math="\mathbb{R}^2" /> の <InlineMath math="x" /> 軸 <InlineMath math="A=\{(a,0)\}" /> と <InlineMath math="y" /> 軸 <InlineMath math="B=\{(0,b)\}" /> は部分空間であるが、和集合 <InlineMath math="A\cup B" /> は <InlineMath math="(1,0)+(0,1)=(1,1)" /> を含まないので和について閉じておらず、部分空間ではない。部分空間の「和」<InlineMath math="A+B" />（今の例では <InlineMath math="\mathbb{R}^2" /> 全体）は和集合とは異なる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 次元定理と和空間の次元
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">次元定理（和空間の次元）</h2>

            <p>
                部分空間の大きさ（基底の数）を「次元（<InlineMath math="\dim" />）」と呼びます（次元については次章で厳密に定めますが、ここでは「拡がり具合・パラメータの数」と考えてください）。
                和空間の広がり具合を計算する基本公式があります。これは確率の公式 <InlineMath math="P(A \cup B) = P(A) + P(B) - P(A \cap B)" /> によく似ています。
            </p>

            <ContentBox type="theorem" title="Theorem 1.5-1 （和空間の次元定理）">
                <p>
                    有限次元ベクトル空間 <InlineMath math="V" /> の部分空間 <InlineMath math="W_1, W_2" /> について、以下の関係が成り立つ：
                </p>
                <BlockMath math="\dim(W_1 + W_2) = \dim W_1 + \dim W_2 - \dim(W_1 \cap W_2)" />
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 1.5-1 は、共通部分と和空間の次元の間の関係を与えます。共通部分の基底から出発して、それぞれの空間の基底へ拡張することで証明します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>
                    部分空間の次元は基底のベクトルの個数である（※次元と基底の厳密な定義は次章で扱うが、ここでは既知として証明する）。<br />
                    まず、共通部分 <InlineMath math="W_1 \cap W_2" /> の基底を <InlineMath math="\{\boldsymbol{u}_1, \dots, \boldsymbol{u}_k\}" /> とする。すなわち <InlineMath math="\dim(W_1 \cap W_2) = k" /> である。<br />
                    この基底を拡張して、<InlineMath math="W_1" /> の基底を <InlineMath math="\{\boldsymbol{u}_1, \dots, \boldsymbol{u}_k, \boldsymbol{v}_1, \dots, \boldsymbol{v}_m\}" />、<InlineMath math="W_2" /> の基底を <InlineMath math="\{\boldsymbol{u}_1, \dots, \boldsymbol{u}_k, \boldsymbol{w}_1, \dots, \boldsymbol{w}_n\}" /> とする。<br />
                    このとき <InlineMath math="\dim W_1 = k + m" />、<InlineMath math="\dim W_2 = k + n" /> となる。
                </p>
                <p className="mt-2">
                    定理の等式を示すには、和集合 <InlineMath math="B = \{\boldsymbol{u}_1, \dots, \boldsymbol{u}_k, \boldsymbol{v}_1, \dots, \boldsymbol{v}_m, \boldsymbol{w}_1, \dots, \boldsymbol{w}_n\}" /> が <InlineMath math="W_1 + W_2" /> の基底となることを示せばよい。
                    （そうすれば <InlineMath math="\dim(W_1 + W_2) = k + m + n = (k+m) + (k+n) - k = \dim W_1 + \dim W_2 - \dim(W_1 \cap W_2)" /> が成り立つ）
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li>
                        <strong><InlineMath math="B" /> が <InlineMath math="W_1 + W_2" /> を生成すること：</strong><br />
                        任意の <InlineMath math="\boldsymbol{x} \in W_1 + W_2" /> は <InlineMath math="\boldsymbol{x} = \boldsymbol{x}_1 + \boldsymbol{x}_2" /> と書ける。<InlineMath math="\boldsymbol{x}_1 \in W_1" /> は <InlineMath math="\boldsymbol{u}_i, \boldsymbol{v}_j" /> の線形結合で、<InlineMath math="\boldsymbol{x}_2 \in W_2" /> は <InlineMath math="\boldsymbol{u}_i, \boldsymbol{w}_l" /> の線形結合で書けるため、その和である <InlineMath math="\boldsymbol{x}" /> は <InlineMath math="B" /> のベクトルの線形結合として表せる。
                    </li>
                    <li>
                        <strong><InlineMath math="B" /> が線形独立であること：</strong><br />
                        <InlineMath math="B" /> の線形結合を <InlineMath math="\boldsymbol{0}" /> とおく。すなわち <InlineMath math="\displaystyle \sum_{i=1}^k a_i \boldsymbol{u}_i + \sum_{j=1}^m b_j \boldsymbol{v}_j + \sum_{l=1}^n c_l \boldsymbol{w}_l = \boldsymbol{0}" />。<br />
                        移項すると、<InlineMath math="\displaystyle \sum_{l=1}^n c_l \boldsymbol{w}_l = -\sum_{i=1}^k a_i \boldsymbol{u}_i - \sum_{j=1}^m b_j \boldsymbol{v}_j" /> となる。<br />
                        左辺は <InlineMath math="W_2" /> の元、右辺は <InlineMath math="W_1" /> の元である。両者が等しいということは、このベクトルは <InlineMath math="W_1 \cap W_2" /> に属することを意味する。
                        ゆえに、左辺は <InlineMath math="W_1 \cap W_2" /> の基底 <InlineMath math="\{\boldsymbol{u}_1, \dots, \boldsymbol{u}_k\}" /> の線形結合で表せるはずである。<br />
                        <InlineMath math="\displaystyle \sum_{l=1}^n c_l \boldsymbol{w}_l = \sum_{i=1}^k d_i \boldsymbol{u}_i \implies \sum_{i=1}^k d_i \boldsymbol{u}_i - \sum_{l=1}^n c_l \boldsymbol{w}_l = \boldsymbol{0}" /><br />
                        <InlineMath math="W_2" /> の基底 <InlineMath math="\{\boldsymbol{u}_i\} \cup \{\boldsymbol{w}_l\}" /> は線形独立なので、係数はすべて0であり、特に <InlineMath math="c_1 = \dots = c_n = 0" />。
                        これを最初の式に代入すると、<InlineMath math="\displaystyle \sum_{i=1}^k a_i \boldsymbol{u}_i + \sum_{j=1}^m b_j \boldsymbol{v}_j = \boldsymbol{0}" />。
                        <InlineMath math="W_1" /> の基底 <InlineMath math="\{\boldsymbol{u}_i\} \cup \{\boldsymbol{v}_j\}" /> は線形独立なので、<InlineMath math="a_i = 0, b_j = 0" /> となる。
                        すべての係数が0となるため、<InlineMath math="B" /> は線形独立である。
                    </li>
                </ul>
                <p className="mt-2">以上により <InlineMath math="B" /> は基底であり、次元定理が証明された。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                次元定理を、Example 1.5-1 の2つの平面に当てはめて確かめます。
            </p>


            <ContentBox type="example" title="Example 1.5-3 （次元定理の確認）">
                <p>Example 1.5-1 の <InlineMath math="U,W" /> について、<InlineMath math="\dim U=2" />、<InlineMath math="\dim W=2" />、<InlineMath math="\dim(U\cap W)=1" />（<InlineMath math="y" /> 軸）であるから、<InlineMath math="\dim(U+W)=2+2-1=3" /> となり、<InlineMath math="U+W=\mathbb{R}^3" /> の次元 <InlineMath math="3" /> と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 直和
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">直和 (Direct Sum)</h2>

            <p>
                2つの部分空間どうしの共通部分が「原点（零ベクトル）」しかないとき、その和空間は特別な構造を持ちます。これを「直和」と呼びます。
            </p>

            <ContentBox type="definition" title="Definition 1.5-2 （直和）">
                <p>
                    和空間 <InlineMath math="W = W_1 + W_2" /> に属する任意のベクトル <InlineMath math="\boldsymbol{x}" /> に対して、
                </p>
                <BlockMath math="\boldsymbol{x} = \boldsymbol{x}_1 + \boldsymbol{x}_2 \quad (\boldsymbol{x}_1 \in W_1, \boldsymbol{x}_2 \in W_2)" />
                <p>
                    という表現が<b>ただ1通りに（一意に）定まる</b>とき、この和を<b>直和 (Direct sum)</b> といい、<InlineMath math="W_1 \oplus W_2" /> と表す。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.5-4 （直和の例と直和でない例）">
                <p><InlineMath math="\mathbb{R}^2" /> の部分空間 <InlineMath math="W_1=\mathrm{Span}\{(1,0)\}" />、<InlineMath math="W_2=\mathrm{Span}\{(0,1)\}" /> について、任意のベクトル <InlineMath math="(a,b)" /> は <InlineMath math="(a,0)+(0,b)" /> とただ一通りに書けるので、<InlineMath math="\mathbb{R}^2=W_1\oplus W_2" /> である（<InlineMath math="W_1\cap W_2=\{\boldsymbol{0}\}" />）。一方、<InlineMath math="\mathbb{R}^3" /> の <InlineMath math="xy" /> 平面 <InlineMath math="W_1" /> と <InlineMath math="xz" /> 平面 <InlineMath math="W_2" /> の和は <InlineMath math="\mathbb{R}^3" /> であるが、共通部分が <InlineMath math="x" /> 軸であり、たとえば <InlineMath math="(1,0,0)=(1,0,0)+\boldsymbol{0}=\boldsymbol{0}+(1,0,0)" /> と2通りに分解できるので直和ではない。</p>
            </ContentBox>

            <Figure label="Figure 1.5-1" caption={<>直和と、直和でない例。<InlineMath math="\mathbb{R}^2" /> のベクトル <InlineMath math="(a,b)" /> は <InlineMath math="(a,0)+(0,b)" /> とただ1通りに表される。<InlineMath math="\mathbb{R}^3" /> の <InlineMath math="xy" /> 平面と <InlineMath math="xz" /> 平面は <InlineMath math="x" /> 軸で交わるので、和は直和でない。</>}>
                <Fig1_5_1 />
            </Figure>

            <p className="leading-relaxed">
                Example 1.5-4 で見たように、直和では和の分解が一意に定まります。この性質を、共通部分や次元を使った判定条件に言い換えておくと、直和かどうかを調べるのがずっと楽になります。
            </p>


            <ContentBox type="theorem" title="Theorem 1.5-2 （直和の同値条件）">
                <p>
                    部分空間 <InlineMath math="W_1, W_2" /> の和空間 <InlineMath math="W = W_1 + W_2" /> が直和となる（<InlineMath math="W_1 \oplus W_2" /> と書ける）ためには、以下の条件のいずれか（すべて同値）を満たすことが必要十分である。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li>任意のベクトル <InlineMath math="\boldsymbol{x} \in W" /> の分解 <InlineMath math="\boldsymbol{x} = \boldsymbol{x}_1 + \boldsymbol{x}_2" /> が一意的である（定義）。</li>
                    <li><InlineMath math="\boldsymbol{0} = \boldsymbol{x}_1 + \boldsymbol{x}_2" /> （<InlineMath math="\boldsymbol{x}_1 \in W_1, \boldsymbol{x}_2 \in W_2" />）ならば、<InlineMath math="\boldsymbol{x}_1 = \boldsymbol{0}" /> かつ <InlineMath math="\boldsymbol{x}_2 = \boldsymbol{0}" /> となる。</li>
                    <li>ベクトル空間としての共通部分が零ベクトルのみである： <InlineMath math="W_1 \cap W_2 = \{\boldsymbol{0}\}" /></li>
                </ol>
            </ContentBox>

            <p className="leading-relaxed">
                条件1、2、3が互いに同値であることを、順に示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>
                    まず、<strong>条件1（表現の一意性）は「直和であること」の定義そのもの</strong>であるため、条件1, 2, 3が互いに同値であることを示せば、それらがすべて「直和であること（<InlineMath math="W_1 \oplus W_2" />）」と同値であることが示されたことになる。
                </p>
                <p className="mt-4">
                    <strong>(1 <InlineMath math="\implies" /> 2)</strong> <InlineMath math="\boldsymbol{x}_1 + \boldsymbol{x}_2 = \boldsymbol{0}" /> （<InlineMath math="\boldsymbol{x}_1 \in W_1, \boldsymbol{x}_2 \in W_2" />）とする。<br />
                    一方、零ベクトルの自明な分解として <InlineMath math="\boldsymbol{0} \in W_1" /> および <InlineMath math="\boldsymbol{0} \in W_2" /> を用いた <InlineMath math="\boldsymbol{0} + \boldsymbol{0} = \boldsymbol{0}" /> が存在する。
                    条件1より分解の表現は一意的でなければならないため、各成分を比較して <InlineMath math="\boldsymbol{x}_1 = \boldsymbol{0}" /> かつ <InlineMath math="\boldsymbol{x}_2 = \boldsymbol{0}" /> を得る。
                </p>
                <p className="mt-4">
                    <strong>(2 <InlineMath math="\implies" /> 3)</strong> <InlineMath math="\boldsymbol{x} \in W_1 \cap W_2" /> を取る。<br />
                    このとき <InlineMath math="\boldsymbol{x} \in W_1" /> であり、同時に部分空間の性質から <InlineMath math="-\boldsymbol{x} \in W_2" /> である。
                    和をとると <InlineMath math="\boldsymbol{x} + (-\boldsymbol{x}) = \boldsymbol{0}" />。
                    これは <InlineMath math="W_1" /> の元と <InlineMath math="W_2" /> の元の和が零ベクトルになることを示している。
                    条件2より、それぞれの元は零でなければならないため、<InlineMath math="\boldsymbol{x} = \boldsymbol{0}" /> （かつ <InlineMath math="-\boldsymbol{x} = \boldsymbol{0}" />）。よって <InlineMath math="W_1 \cap W_2 = \{\boldsymbol{0}\}" /> である。
                </p>
                <p className="mt-4">
                    <strong>(3 <InlineMath math="\implies" /> 1)</strong> 任意のベクトル <InlineMath math="\boldsymbol{x} \in W" /> が <InlineMath math="\boldsymbol{x} = \boldsymbol{x}_1 + \boldsymbol{x}_2 = \boldsymbol{y}_1 + \boldsymbol{y}_2" /> （ただし <InlineMath math="\boldsymbol{x}_1, \boldsymbol{y}_1 \in W_1" />、<InlineMath math="\boldsymbol{x}_2, \boldsymbol{y}_2 \in W_2" />）と2通りに書けたとする。<br />
                    両辺を移項すると <InlineMath math="\boldsymbol{x}_1 - \boldsymbol{y}_1 = \boldsymbol{y}_2 - \boldsymbol{x}_2" /> となる。
                    左辺は <InlineMath math="W_1" /> の元どうしの差なので <InlineMath math="W_1" /> に属し、右辺は <InlineMath math="W_2" /> の元どうしの差なので <InlineMath math="W_2" /> に属する。
                    つまりこの等しいベクトルは <InlineMath math="W_1" /> と <InlineMath math="W_2" /> の両方に属しているため、<InlineMath math="W_1 \cap W_2" /> の元である。
                    条件3より <InlineMath math="W_1 \cap W_2 = \{\boldsymbol{0}\}" /> であるため、両辺は等しく <InlineMath math="\boldsymbol{0}" /> となる。<br />
                    したがって <InlineMath math="\boldsymbol{x}_1 - \boldsymbol{y}_1 = \boldsymbol{0} \implies \boldsymbol{x}_1 = \boldsymbol{y}_1" />、かつ <InlineMath math="\boldsymbol{y}_2 - \boldsymbol{x}_2 = \boldsymbol{0} \implies \boldsymbol{x}_2 = \boldsymbol{y}_2" />。
                    これより分解は一意である。
                </p>
                <p className="mt-2">以上より、1, 2, 3 の条件は互いに同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直和になる場合とならない場合を、具体例で比べてみましょう。
            </p>


            <ContentBox type="example" title="Example 1.5-5 （直和になる例）">
                <p><InlineMath math="\mathbb{R}^2=\{(a,0)\}\oplus\{(0,b)\}" /> は、任意の <InlineMath math="(a,b)=(a,0)+(0,b)" /> の分解が一意なので直和である。もう1つの例として、<InlineMath math="\mathbb{R}^3" /> の平面 <InlineMath math="P=\{x+y+z=0\}" /> と直線 <InlineMath math="L=\mathrm{Span}\{(1,1,1)\}" /> を考える。<InlineMath math="(t,t,t)\in P" /> とすると <InlineMath math="3t=0" /> より <InlineMath math="t=0" /> なので <InlineMath math="P\cap L=\{\boldsymbol{0}\}" /> であり、<InlineMath math="\dim P+\dim L=2+1=3" /> から <InlineMath math="\mathbb{R}^3=P\oplus L" /> となる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.5-6 （直和にならない例）">
                <p>Example 1.5-1 の <InlineMath math="U" />（<InlineMath math="xy" /> 平面）と <InlineMath math="W" />（<InlineMath math="yz" /> 平面）は <InlineMath math="U\cap W" /> が <InlineMath math="y" /> 軸であり、零ベクトルのみではない。実際、<InlineMath math="(0,1,0)=(0,1,0)+\boldsymbol{0}=\boldsymbol{0}+(0,1,0)" /> と2通りに分解でき、分解が一意でないので <InlineMath math="U+W" /> は直和ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                2つの例を比べると、直和かどうかは共通部分の大きさで決まっていました。このことを、Theorem 1.5-1 の次元の式と結び付けておきます。
            </p>

            <ContentBox type="remark" title="直和と次元の足し算">
                <p>
                    直和のとき、共通部分は零ベクトルだけなので、その次元は <InlineMath math="0" /> です（<InlineMath math="\dim(W_1 \cap W_2) = 0" />）。したがって、和空間の次元定理（Theorem 1.5-1）は、次のような単純な足し算になります。
                </p>
                <BlockMath math="\dim(W_1 \oplus W_2) = \dim W_1 + \dim W_2" />
                <p>
                    逆に、有限次元のとき <InlineMath math="\dim(W_1 + W_2) = \dim W_1 + \dim W_2" /> が成り立てば、Theorem 1.5-1 から <InlineMath math="\dim(W_1 \cap W_2) = 0" />、つまり <InlineMath math="W_1 \cap W_2 = \{\boldsymbol{0}\}" /> となり、和は直和です。次元を数えるだけで直和かどうかを判定できるので、この形で使うことがよくあります。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">
                この節では、2つの部分空間から共通部分と和空間を作り、その次元の関係と、直和という特別な場合を調べました。要点を次にまとめます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§1.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>2つの部分空間の両方に属する<strong>共通部分</strong>と、両空間のベクトルの足し合わせで作られる<strong>和空間</strong>は、どちらも部分空間になる（Definition 1.5-1, Proposition 1.5-1）。</li>
                    <li>和空間の次元は、それぞれの次元を足して被った共通部分の次元を引いたものになる（Theorem 1.5-1）。</li>
                    <li>共通部分が零ベクトルのみのとき、その和空間への分解方法は一意に定まり、これを<strong>直和</strong> <InlineMath math="W_1 \oplus W_2" /> と呼ぶ（Theorem 1.5-2）。</li>
                    <li>共通部分は部分空間だが和集合は一般に部分空間でない（Example 1.5-2）。和空間が直和かどうかは共通部分が零のみかで判定できる（Example 1.5-5、Example 1.5-6）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
