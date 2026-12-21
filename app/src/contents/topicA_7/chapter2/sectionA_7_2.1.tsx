import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_1_1 } from '../figures/Figures';

export default function PseudorandomGeneratorDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ワンタイムパッドの欠点は、鍵が平文と同じ長さであることでした。この欠点を補う発想は、短い鍵（種）から、長いけれども「ランダムに見える」列を作り、それを鍵の代わりに使うというものです。ランダムに見える列を作る装置が、擬似乱数生成器（pseudorandom generator、PRG）です。</p>

            <p className="leading-relaxed">ここで難しいのは、「ランダムに見える」を数学的に定義することです。短い種から作った長い列は、全体として見れば、ごく一部の列しか出てこないので、本物の乱数とは明らかに違います。それでも「効率的な計算では区別できない」ことを要求するのが、計算量的な擬似乱数の考え方です。この節では、この区別できなさを定義し、PRG を定義して、短い PRG から長い PRG を作る構成を、ハイブリッド論法で証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">識別不可能性とPRG</h2>

            <p className="leading-relaxed">2 つの確率分布が「区別できない」とは、どんな効率的な検査を行っても、2 つの分布に対する結果がほとんど変わらないことです。検査を行うアルゴリズムを識別器とよび、結果の差を優位性として測ります。長さ <InlineMath math="\ell(n)" /> のビット列の分布の族を、安全パラメータ <InlineMath math="n" /> ごとに並べて扱います。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (計算量的識別不可能性)">
                <p>各 <InlineMath math="n" /> に対して、<InlineMath math="\{0, 1\}^{\ell(n)}" /> 上の確率分布 <InlineMath math="X_n" />、<InlineMath math="Y_n" /> があるとする。確率的多項式時間の<b>識別器（distinguisher）</b> <InlineMath math="D" /> の<b>優位性（advantage）</b>を</p>
                <BlockMath math="\mathrm{Adv}_D(n) = \bigl| \Pr[D(1^n, X_n) = 1] - \Pr[D(1^n, Y_n) = 1] \bigr|" />
                <p>と定める。すべての PPT の識別器 <InlineMath math="D" /> について、<InlineMath math="\mathrm{Adv}_D(n)" /> が <InlineMath math="n" /> の無視できる関数のとき、2 つの分布の族は<b>計算量的に識別不可能（computationally indistinguishable）</b>であるといい、<InlineMath math="X \approx_c Y" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (最初のビットが偏った分布)">
                <p><InlineMath math="X_n" /> を、最初のビットが常に 0 で、残りの <InlineMath math="n - 1" /> ビットが一様な <InlineMath math="n" /> ビット列の分布とし、<InlineMath math="Y_n" /> を <InlineMath math="n" /> ビットの一様分布 <InlineMath math="U_n" /> とする。識別器 <InlineMath math="D" /> を「最初のビットが 0 ならば 1 を出力する」とすると、<InlineMath math="\Pr[D(X_n) = 1] = 1" />、<InlineMath math="\Pr[D(Y_n) = 1] = 1/2" /> で、優位性は <InlineMath math="1/2" /> である。これは無視できないので、<InlineMath math="X \not\approx_c Y" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">識別不可能性を使って、擬似乱数生成器を定義します。種の長さを <InlineMath math="n" />、出力の長さを <InlineMath math="\ell(n) > n" /> とします。出力が本物の乱数と区別できなければ、短い種から、長い乱数が「得られた」ことになります。</p>

            <ContentBox type="definition" title="Definition 2.1-2 (擬似乱数生成器)">
                <p>多項式時間の決定的アルゴリズム <InlineMath math="G" /> が、長さ <InlineMath math="n" /> の入力（種）に対して長さ <InlineMath math="\ell(n)" /> の出力を返すとする。多項式 <InlineMath math="\ell" /> は <InlineMath math="\ell(n) > n" /> を満たすとする。次が成り立つとき、<InlineMath math="G" /> を<b>擬似乱数生成器（pseudorandom generator、PRG）</b>という。</p>
                <BlockMath math="G(U_n) \approx_c U_{\ell(n)}" />
                <p>ここで <InlineMath math="G(U_n)" /> は、一様な種 <InlineMath math="s" /> に対する <InlineMath math="G(s)" /> の分布である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (パリティを付けるだけの関数は PRG でない)">
                <p><InlineMath math="G(s) = s \,\|\, (s \text{ のビットの XOR})" /> を考える。出力の長さは <InlineMath math="n + 1" /> で、<InlineMath math="n" /> ビットの種に 1 ビットを足している。識別器 <InlineMath math="D" /> を「最後のビットが、残りのビットの XOR に等しければ 1 を出力する」とすると、<InlineMath math="G(U_n)" /> に対しては必ず 1 を出力する。一方、<InlineMath math="U_{n+1}" /> に対しては、最後のビットが一様なので、確率 <InlineMath math="1/2" /> でしか 1 を出力しない。優位性は <InlineMath math="1/2" /> で無視できないので、<InlineMath math="G" /> は PRG でない。</p>
            </ContentBox>

            <p className="leading-relaxed">この例は、「出力が増える」だけでは不十分で、出力が本物の乱数と、どんな効率的な検査でも区別できないことが本質であることを示しています。では、なぜ「効率的な」検査に限る必要があるのでしょうか。次の命題が、その理由を与えます。計算量に制限がなければ、PRG は必ず見破られます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (計算量に制限がなければ PRG は破れる)">
                <p><InlineMath math="G : \{0, 1\}^n \to \{0, 1\}^{\ell}" />（<InlineMath math="\ell > n" />）に対して、計算量に制限のない識別器 <InlineMath math="D" /> で、優位性が</p>
                <BlockMath math="\mathrm{Adv}_D \ge 1 - 2^{n - \ell}" />
                <p>となるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> の値域 <InlineMath math="R = \{ G(s) : s \in \{0, 1\}^n \}" /> を考える。<InlineMath math="|R| \le 2^n" /> である。識別器 <InlineMath math="D" /> を、「入力が <InlineMath math="R" /> に属するならば 1、そうでなければ 0 を出力する」ものとする（<InlineMath math="R" /> は、すべての種を試せば求められる）。</p>
                <p className="mt-2"><InlineMath math="G(U_n)" /> に対しては、つねに <InlineMath math="R" /> に属するので <InlineMath math="\Pr[D = 1] = 1" /> である。<InlineMath math="U_\ell" /> に対しては <InlineMath math="\Pr[D = 1] = |R|/2^\ell \le 2^{n - \ell}" /> である。したがって、優位性は <InlineMath math="1 - |R|/2^\ell \ge 1 - 2^{n-\ell}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">出力の伸長</h2>

            <p className="leading-relaxed">PRG の定義では、出力が 1 ビットでも種より長ければよいことになっています。実際、1 ビットしか伸ばさない PRG が存在すれば、そこから、出力が多項式長の PRG を作れます。作り方は単純で、PRG の出力の一部を次の種として、繰り返し使います。</p>

            <p className="leading-relaxed">種 <InlineMath math="s_0 = s" /> から始めて、<InlineMath math="G(s_{i-1}) = (s_i, b_i)" />（<InlineMath math="s_i" /> は先頭の <InlineMath math="n" /> ビット、<InlineMath math="b_i" /> は最後の 1 ビット）と計算を繰り返し、出力ビットを <InlineMath math="b_1, b_2, \ldots, b_\ell" /> とします。種を作り替えながら、1 ビットずつ出力を取り出す、という仕組みです。</p>

            <Figure label="Figure 2.1-1" caption={<>1 ビット伸ばす PRG <InlineMath math="G" /> の繰り返しによる、出力の伸長。各段で <InlineMath math="G" /> の出力 <InlineMath math="n + 1" /> ビットのうち、先頭の <InlineMath math="n" /> ビットを次の種 <InlineMath math="s_i" /> とし、最後の 1 ビット <InlineMath math="b_i" />（赤）を出力する。</>}>
                <Fig2_1_1 />
            </Figure>

            <p className="leading-relaxed">この構成が PRG になることを、ハイブリッド論法で示します。ハイブリッド論法は、2 つの分布 <InlineMath math="H_0" /> と <InlineMath math="H_\ell" /> を、途中の分布 <InlineMath math="H_1, \ldots, H_{\ell-1}" /> で結んで、隣り合う分布の差が小さいことを示す方法です。以降の章で、繰り返し使います。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (PRG の出力の伸長)">
                <p><InlineMath math="G : \{0, 1\}^n \to \{0, 1\}^{n+1}" /> が PRG で、<InlineMath math="\ell" /> が多項式であるとする。上の繰り返しで <InlineMath math="s" /> から <InlineMath math="b_1 \cdots b_{\ell(n)}" /> を作る関数 <InlineMath math="G_\ell" /> は、出力の長さが <InlineMath math="\ell(n)" /> の PRG である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="j = 0, 1, \ldots, \ell" /> に対して、分布 <InlineMath math="H_j" /> を、次の列の分布と定める：一様なビット <InlineMath math="r_1, \ldots, r_j" /> を選び、一様な種 <InlineMath math="s \in \{0, 1\}^n" /> から <InlineMath math="G_{\ell - j}" /> で作る <InlineMath math="\ell - j" /> ビットを後ろに並べた、長さ <InlineMath math="\ell" /> の列である。すると <InlineMath math="H_0 = G_\ell(U_n)" /> で、<InlineMath math="H_\ell = U_\ell" /> である。</p>
                <p className="mt-2"><InlineMath math="G_\ell" /> が PRG でない、すなわち PPT の識別器 <InlineMath math="D" /> で優位性 <InlineMath math="\varepsilon(n) = |\Pr[D(H_0) = 1] - \Pr[D(H_\ell) = 1]|" /> が無視できないものがあると仮定して、<InlineMath math="G" /> の識別器 <InlineMath math="D'" /> を作る。<InlineMath math="D'" /> は、入力 <InlineMath math="w \in \{0, 1\}^{n+1}" /> を受け取ると、次を行う。</p>
                <p className="mt-2">(1) <InlineMath math="j \in \{1, \ldots, \ell\}" /> を一様に選ぶ。</p>
                <p>(2) <InlineMath math="w = (s', b)" />（<InlineMath math="s'" /> は先頭の <InlineMath math="n" /> ビット、<InlineMath math="b" /> は最後の 1 ビット）とみて、一様なビット <InlineMath math="r_1, \ldots, r_{j-1}" /> を選び、列 <InlineMath math="(r_1, \ldots, r_{j-1}, b, G_{\ell - j}(s'))" /> を <InlineMath math="D" /> に渡す。</p>
                <p>(3) <InlineMath math="D" /> の出力をそのまま出力する。</p>
                <p className="mt-2"><InlineMath math="w = G(s)" /> が PRG の出力（<InlineMath math="s" /> は一様）のとき、<InlineMath math="D" /> に渡される列は <InlineMath math="H_{j-1}" /> に従う。<InlineMath math="w" /> が一様なとき、<InlineMath math="(s', b)" /> は独立な一様乱数で、渡される列は <InlineMath math="H_j" /> に従う。したがって、<InlineMath math="D'" /> の優位性は、</p>
                <BlockMath math="\begin{aligned} & \frac{1}{\ell} \sum_{j=1}^{\ell} \bigl| \Pr[D(H_{j-1}) = 1] - \Pr[D(H_j) = 1] \bigr| \\ &\ge \frac{1}{\ell} \bigl| \Pr[D(H_0) = 1] - \Pr[D(H_\ell) = 1] \bigr| \\ &= \frac{\varepsilon(n)}{\ell(n)} \end{aligned}" />
                <p>である（三角不等式を使った）。<InlineMath math="\varepsilon" /> が無視できず、<InlineMath math="\ell" /> が多項式なので、<InlineMath math="\varepsilon/\ell" /> も無視できない。これは、<InlineMath math="G" /> が PRG であることに反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明は、帰着（reduction）の典型的な形をしています。「構成した方式を破る攻撃者 <InlineMath math="D" />」から、「元の部品を破る攻撃者 <InlineMath math="D'" />」を作り、部品が安全であるという仮定に矛盾させるのです。以降のすべての安全性の証明は、この形をとります。ハイブリッド論法の様子を、小さな場合で書き出してみましょう。</p>

            <ContentBox type="example" title="Example 2.1-3 (3 ビットの出力のハイブリッド)">
                <p><InlineMath math="n = 2" />、<InlineMath math="\ell = 3" /> の場合に、4 つの分布を書き下す。<InlineMath math="s, s', s''" /> は一様な 2 ビットの種、<InlineMath math="r_1, r_2, r_3" /> は一様なビットである。</p>
                <BlockMath math="\begin{aligned} H_0 &: (b_1, b_2, b_3) = G_3(s) \\ H_1 &: (r_1,\ G_2(s')) \\ H_2 &: (r_1, r_2,\ G_1(s'')) \\ H_3 &: (r_1, r_2, r_3) \end{aligned}" />
                <p>隣り合う分布 <InlineMath math="H_{j-1}" /> と <InlineMath math="H_j" /> の違いは、第 <InlineMath math="j" /> 段の出力 <InlineMath math="(s_j, b_j) = G(s_{j-1})" /> を、一様な <InlineMath math="n + 1" /> ビットに置き換えたことだけで、その識別は、<InlineMath math="G" /> の識別に帰着する。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="実際の擬似乱数生成器と、存在の問題">
                <p>実際の暗号では、ChaCha20 のような専用の設計や、AES を使う方式（次節以降で学ぶ擬似乱数関数を使う構成）が、擬似乱数生成器として使われています。これらが、定義の意味で PRG であることは、証明されていません。「既知のどんな攻撃でも区別できない」という経験的な根拠に基づく仮定です。</p>
                <p className="mt-2">PRG の存在を、より基本的な仮定に帰着させる研究もあります。ハーシュタッド（Håstad）、インパリアッツォ（Impagliazzo）、レヴィン（Levin）、ルビー（Luby）は、1999 年に、一方向性関数（計算は易しいが、逆を求めるのは難しい関数）が存在することと、PRG が存在することが同値であることを示しました。暗号の計算量的な安全性は、このような、計算の困難さの仮定の上に築かれます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、計算量的識別不可能性、PRG の定義、そして、PRG の出力を多項式長まで伸ばせることを、ハイブリッド論法で証明しました。次の節 §2.2 では、PRG の出力を、ワンタイムパッドの鍵の代わりに使って、短い鍵で任意の長さの平文を暗号化するストリーム暗号を作り、その安全性を証明します。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>2 つの分布が計算量的に識別不可能であるとは、PPT のどんな識別器でも、優位性が無視できること（Definition 2.1-1）。</li>
                    <li>PRG は、短い種を伸ばした出力が、一様な乱数と識別不可能な、多項式時間の決定的アルゴリズム（Definition 2.1-2）。</li>
                    <li>計算量に制限がなければ、PRG は必ず破れる（Proposition 2.1-1）。</li>
                    <li>1 ビットを伸ばす PRG から、多項式長の PRG が、繰り返しとハイブリッド論法で作れる（Theorem 2.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
