import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function NormAndTriangleInequality() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                内積空間において、最も基本的な概念の一つが「ベクトルの大きさ（長さ）」です。<br />
                抽象的なベクトル空間であっても、内積さえ定義されていれば、その「自分自身との内積」を用いることで、すべてのベクトルに対して自然に「長さ」という概念を導入することができます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ノルムの定義と性質</h2>

            <p>
                高校数学では、平面ベクトルの長さが <InlineMath math="| \boldsymbol{x} | = \sqrt{x_1^2 + x_2^2}" /> となることを学びました。<br />
                これはまさに「自分自身との内積の平方根」です。これを一般化します。
            </p>

            <ContentBox type="definition" title="Definition 8.2-1 （内積から誘導されるノルム / Induced Norm）">
                <p>
                    内積空間 <InlineMath math="V" /> において、ベクトル <InlineMath math="\boldsymbol{x} \in V" /> の<b>ノルム（長さ、大きさ）</b>を次のように定義し、<InlineMath math="\| \boldsymbol{x} \|" /> と表記する。
                </p>
                <BlockMath math="\| \boldsymbol{x} \| = \sqrt{\langle \boldsymbol{x}, \boldsymbol{x} \rangle}" />
                <p>
                    内積の正値性の公理により <InlineMath math="\langle \boldsymbol{x}, \boldsymbol{x} \rangle \geq 0" /> であるため、平方根の中身は常に非負の実数であり、この定義は矛盾なく意味を持つ。<br />
                    また、次の性質も成り立つ（Proposition 8.2-1 で証明する）。
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><InlineMath math="\| \boldsymbol{x} \| \geq 0" /> かつ（<InlineMath math="\| \boldsymbol{x} \| = 0 \iff \boldsymbol{x} = \boldsymbol{0}" />）</li>
                    <li><InlineMath math="\| c\boldsymbol{x} \| = |c| \| \boldsymbol{x} \|" /> （スカラー倍の性質）</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 8.2-1 （ノルムの計算）">
                <p><InlineMath math="\mathbb{R}^2" /> の標準内積では <InlineMath math="\|(3,4)\|=\sqrt{9+16}=5" /> である。<InlineMath math="C[0,\pi]" /> の内積 <InlineMath math="\displaystyle \int_0^\pi fg\,dx" /> では、<InlineMath math="\displaystyle \|\sin x\|^2=\int_0^\pi\sin^2x\,dx=\int_0^\pi\frac{1-\cos 2x}{2}\,dx=\frac{\pi}{2}" /> であるから <InlineMath math="\|\sin x\|=\sqrt{\pi/2}" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ノルムが 1 のベクトルは、特別な役割を果たします。補足しておきます。
            </p>


            <ContentBox type="remark" title="単位ベクトルと正規化">
                <p>
                    ノルムが <InlineMath math="1" /> であるベクトル（<InlineMath math="\| \boldsymbol{x} \| = 1" />）を<strong>単位ベクトル（Unit Vector）</strong>と呼びます。<br />
                    零でない任意のベクトル <InlineMath math="\boldsymbol{v}" /> に対して、その自身の長さの逆数を掛ける操作
                </p>
                <BlockMath math="\boldsymbol{e} = \frac{1}{\| \boldsymbol{v} \|} \boldsymbol{v}" />
                <p>
                    を行うことで、同じ方向を向いた単位ベクトルを得ることができます。この操作を<strong>正規化（Normalization）</strong>と呼びます。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                任意の非零ベクトルを単位ベクトルに直す操作を、具体例で確認しましょう。
            </p>


            <ContentBox type="example" title="Example 8.2-2 （正規化の計算）">
                <p><InlineMath math="\boldsymbol{v}=(1,2,2)" /> は <InlineMath math="\|\boldsymbol{v}\|=\sqrt{1+4+4}=3" /> であるから、<InlineMath math="\boldsymbol{v}/3=(1/3,2/3,2/3)" /> が単位ベクトルである。実際 <InlineMath math="\frac{1}{9}+\frac{4}{9}+\frac{4}{9}=1" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ノルムは長さの一般化として、期待される性質を満たします。次の命題にまとめます。
            </p>


            <ContentBox type="proposition" title="Proposition 8.2-1 （ノルムの基本性質）">
                <p>内積空間のノルムは次を満たす。<InlineMath math="\|c\boldsymbol{x}\|=|c|\|\boldsymbol{x}\|" />、<InlineMath math="\|\boldsymbol{x}\|=0\iff\boldsymbol{x}=\boldsymbol{0}" />、および中線定理（平行四辺形の法則）<InlineMath math="\|\boldsymbol{x}+\boldsymbol{y}\|^2+\|\boldsymbol{x}-\boldsymbol{y}\|^2=2\|\boldsymbol{x}\|^2+2\|\boldsymbol{y}\|^2" />。</p>
            </ContentBox>

            <p className="leading-relaxed">
                内積の性質から、順に確かめます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\|c\boldsymbol{x}\|^2=\langle c\boldsymbol{x},c\boldsymbol{x}\rangle=c\overline{c}\langle\boldsymbol{x},\boldsymbol{x}\rangle=|c|^2\|\boldsymbol{x}\|^2" /> であるから、平方根をとって第1式を得る（実内積では <InlineMath math="\overline{c}=c" />）。第2式は <InlineMath math="\|\boldsymbol{x}\|^2=\langle\boldsymbol{x},\boldsymbol{x}\rangle=0" /> と正値性から従う。中線定理については、<InlineMath math="\|\boldsymbol{x}\pm\boldsymbol{y}\|^2=\|\boldsymbol{x}\|^2\pm(\langle\boldsymbol{x},\boldsymbol{y}\rangle+\langle\boldsymbol{y},\boldsymbol{x}\rangle)+\|\boldsymbol{y}\|^2" /> と展開できる。辺々加えると、複号の項が打ち消し合って <InlineMath math="2\|\boldsymbol{x}\|^2+2\|\boldsymbol{y}\|^2" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                内積から決まるノルム以外にも、ノルムの条件を満たす量があります。その違いを例で見てみましょう。
            </p>


            <ContentBox type="example" title="Example 8.2-3 （内積から誘導されないノルム）">
                <p><InlineMath math="\mathbb{R}^2" /> のノルム <InlineMath math="\|\boldsymbol{x}\|_1=|x_1|+|x_2|" /> について <InlineMath math="\boldsymbol{x}=(1,0)" />、<InlineMath math="\boldsymbol{y}=(0,1)" /> とすると、<InlineMath math="\|\boldsymbol{x}+\boldsymbol{y}\|_1^2+\|\boldsymbol{x}-\boldsymbol{y}\|_1^2=2^2+2^2=8" /> であり、<InlineMath math="2\|\boldsymbol{x}\|_1^2+2\|\boldsymbol{y}\|_1^2=2+2=4" /> である。中線定理が成り立たないので、<InlineMath math="\|\cdot\|_1" /> はどの内積からも誘導されない。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">三角不等式</h2>

            <p>
                「三角形の2辺の長さの和は、残りの1辺の長さよりも必ず長くなる」という有名な幾何学の定理があります。最短距離は直線である、という直感の表れです。<br />
                関数空間のような抽象的な内積空間においても、この性質が等しく成り立ちます。<br />
                （※証明の途中で、次節で証明する「コーシー＝シュワルツの不等式」を使用します。その証明はこの定理に依存しません。）
            </p>

            <ContentBox type="theorem" title="Theorem 8.2-1 （三角不等式 / Triangle Inequality）">
                <p>
                    内積空間 <InlineMath math="V" /> の任意のベクトル <InlineMath math="\boldsymbol{x}, \boldsymbol{y} \in V" /> に対して、必ず以下の不等式が成り立つ。
                </p>
                <BlockMath math="\| \boldsymbol{x} + \boldsymbol{y} \| \leq \| \boldsymbol{x} \| + \| \boldsymbol{y} \|" />
                <p>
                    （等号が成立するのは、一方が他方の非負のスカラー倍である場合、すなわち方向が等しい場合に限る。）
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                両辺を2乗して展開し、次節で証明するコーシー＝シュワルツの不等式を用いて示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>
                    両辺ともに非負（<InlineMath math="\geq 0" />）であるため、両辺を2乗したものが成り立つことを示せばよい。左辺の2乗を内積の性質を用いて展開する。
                </p>
                <BlockMath math="\| \boldsymbol{x} + \boldsymbol{y} \|^2 = \langle \boldsymbol{x} + \boldsymbol{y}, \boldsymbol{x} + \boldsymbol{y} \rangle" />
                <p>双線形性を用いて各項を展開すると、</p>
                <BlockMath math="= \langle \boldsymbol{x}, \boldsymbol{x} \rangle + \langle \boldsymbol{x}, \boldsymbol{y} \rangle + \langle \boldsymbol{y}, \boldsymbol{x} \rangle + \langle \boldsymbol{y}, \boldsymbol{y} \rangle" />
                <p>
                    ここで、対称性より <InlineMath math="\langle \boldsymbol{y}, \boldsymbol{x} \rangle = \langle \boldsymbol{x}, \boldsymbol{y} \rangle" /> であり、<InlineMath math="\langle \boldsymbol{x}, \boldsymbol{x} \rangle = \| \boldsymbol{x} \|^2" />、<InlineMath math="\langle \boldsymbol{y}, \boldsymbol{y} \rangle = \| \boldsymbol{y} \|^2" /> であるため、
                </p>
                <BlockMath math="= \| \boldsymbol{x} \|^2 + 2\langle \boldsymbol{x}, \boldsymbol{y} \rangle + \| \boldsymbol{y} \|^2 \quad \dots (*)" />
                <p>
                    となる。<br />
                    （※ 複素空間の場合は、<InlineMath math="\langle \boldsymbol{x}, \boldsymbol{y} \rangle + \langle \boldsymbol{y}, \boldsymbol{x} \rangle = \langle \boldsymbol{x}, \boldsymbol{y} \rangle + \overline{\langle \boldsymbol{x}, \boldsymbol{y} \rangle} = 2 \mathrm{Re}(\langle \boldsymbol{x}, \boldsymbol{y} \rangle)" /> となる。）
                </p>
                <p>
                    実数において、任意の数 <InlineMath math="a" /> はその絶対値以下である（<InlineMath math="a \leq |a|" />）。さらに、次節で証明する Theorem 8.3-1「コーシー＝シュワルツの不等式（<InlineMath math="|\langle \boldsymbol{x}, \boldsymbol{y} \rangle| \leq \| \boldsymbol{x} \| \| \boldsymbol{y} \|" />）」を適用すると、
                </p>
                <BlockMath math="\langle \boldsymbol{x}, \boldsymbol{y} \rangle \leq |\langle \boldsymbol{x}, \boldsymbol{y} \rangle| \leq \| \boldsymbol{x} \| \| \boldsymbol{y} \|" />
                <p>
                    という関係が得られる。これを <InlineMath math="(*)" /> 式に適用すると、
                </p>
                <BlockMath math="\| \boldsymbol{x} + \boldsymbol{y} \|^2 \leq \| \boldsymbol{x} \|^2 + 2\| \boldsymbol{x} \| \| \boldsymbol{y} \| + \| \boldsymbol{y} \|^2" />
                <p>
                    右辺は完全平方式であるため、因数分解してまとめると、
                </p>
                <BlockMath math="\| \boldsymbol{x} + \boldsymbol{y} \|^2 \leq (\| \boldsymbol{x} \| + \| \boldsymbol{y} \|)^2" />
                <p>
                    両辺の平方根をとる（両辺は非負なので不等号の向きは変わらない）ことで、
                </p>
                <BlockMath math="\| \boldsymbol{x} + \boldsymbol{y} \| \leq \| \boldsymbol{x} \| + \| \boldsymbol{y} \|" />
                <p>
                    が得られ、証明が完了する。
                </p>
                
                <p>等号の条件について。等号が成り立つのは、<InlineMath math="\langle\boldsymbol{x},\boldsymbol{y}\rangle=|\langle\boldsymbol{x},\boldsymbol{y}\rangle|=\|\boldsymbol{x}\|\|\boldsymbol{y}\|" /> のときである。Theorem 8.3-1 により <InlineMath math="\boldsymbol{x},\boldsymbol{y}" /> は線形従属であり、<InlineMath math="\boldsymbol{y}=\boldsymbol{0}" /> であるか <InlineMath math="\boldsymbol{x}=c\boldsymbol{y}" /> と書ける。後者では <InlineMath math="\langle\boldsymbol{x},\boldsymbol{y}\rangle=c\|\boldsymbol{y}\|^2\geq 0" /> から <InlineMath math="c\geq 0" /> である。逆に <InlineMath math="\boldsymbol{x}=c\boldsymbol{y}" />（<InlineMath math="c\geq 0" />）なら <InlineMath math="\|\boldsymbol{x}+\boldsymbol{y}\|=(1+c)\|\boldsymbol{y}\|=\|\boldsymbol{x}\|+\|\boldsymbol{y}\|" /> となり等号が成り立つ。</p>
                
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                三角不等式の等号が成り立つ場合と成り立たない場合を、確かめましょう。
            </p>


            <ContentBox type="example" title="Example 8.2-4 （三角不等式の確認）">
                <p><InlineMath math="\boldsymbol{x}=(3,4)" />、<InlineMath math="\boldsymbol{y}=(1,0)" /> では <InlineMath math="\|\boldsymbol{x}+\boldsymbol{y}\|=\|(4,4)\|=4\sqrt{2}\approx 5.66" /> であり、<InlineMath math="\|\boldsymbol{x}\|+\|\boldsymbol{y}\|=5+1=6" /> であるから不等式が成り立つ。平行なベクトル <InlineMath math="(3,4)" /> と <InlineMath math="(6,8)" /> では <InlineMath math="\|(9,12)\|=15=5+10" /> となり、等号が成立する。</p>
            </ContentBox>



            <p className="leading-relaxed">
                以上で「ノルムと三角不等式」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §8.3 では「コーシー＝シュワルツの不等式」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>「自分自身との内積の平方根」をベクトルの<strong>ノルム（長さ）</strong>と定義する（Definition 8.2-1）。</li>
                    <li>ノルムを用いてベクトルを自分自身の長さで割る操作を<strong>正規化</strong>といい、長さ1の単位ベクトルを作る。</li>
                    <li>どんな内積空間であっても「遠回りするより直接向かったほうが（ノルムの和として）距離が短い」という<strong>三角不等式</strong>が厳密に成り立つ（Theorem 8.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
