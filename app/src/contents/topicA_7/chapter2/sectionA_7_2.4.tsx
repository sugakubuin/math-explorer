import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_4_1 } from '../figures/Figures';

export default function BlockCipherStructures() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、擬似乱数置換（PRP）を理想的な部品として使いました。現実には、この部品の役割を果たすのが、ブロック暗号（block cipher）です。ブロック暗号は、一定の長さのブロックを、鍵で指定される置換でかき混ぜる装置で、AES が代表です。</p>

            <p className="leading-relaxed">この節では、ブロック暗号の 2 つの代表的な構造を調べます。1 つは、DES が使ったフェイステル構造で、ラウンド関数が置換でなくても、全体が置換になるという巧みな性質をもちます。もう 1 つは、AES が使った SPN 構造で、置換と、ビットの混ぜ合わせの繰り返しです。最後に、単純に思える「二重の暗号化」が、見かけほど安全でないことを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フェイステル構造</h2>

            <p className="leading-relaxed">まず、ブロック暗号の定義を確認します。平文のブロックと暗号文のブロックは同じ長さで、鍵を固定すると、暗号化は、ブロックの全単射（置換）になります。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (ブロック暗号)">
                <p><b>ブロック暗号（block cipher）</b>は、鍵 <InlineMath math="k \in \{0, 1\}^{\kappa}" /> とブロック <InlineMath math="x \in \{0, 1\}^{b}" /> から <InlineMath math="E_k(x) \in \{0, 1\}^{b}" /> を計算する、効率的な鍵つき関数で、各鍵 <InlineMath math="k" /> について <InlineMath math="E_k" /> が置換であり、逆置換 <InlineMath math="D_k = E_k^{-1}" /> も効率的に計算できるものをいう。<InlineMath math="b" /> を<b>ブロック長</b>、<InlineMath math="\kappa" /> を<b>鍵長</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (DES と AES のパラメータ)">
                <p>DES（Data Encryption Standard）は、ブロック長 <InlineMath math="b = 64" />、鍵長 <InlineMath math="\kappa = 56" /> である。AES（Advanced Encryption Standard）は、ブロック長 <InlineMath math="b = 128" /> で、鍵長は <InlineMath math="\kappa = 128, 192, 256" /> の 3 種類である。鍵 1 つにつき <InlineMath math="E_k" /> が 1 つの置換を与えるので、DES は <InlineMath math="2^{56}" /> 個の置換を、AES-128 は <InlineMath math="2^{128}" /> 個の置換を使う。64 ビットのブロックの置換は <InlineMath math="(2^{64})!" /> 通りあるので、実際に使われるのは、そのごく一部である。</p>
            </ContentBox>

            <p className="leading-relaxed">置換を設計するのは、簡単ではありません。ラウンド関数 <InlineMath math="f" /> が、何を計算するものであっても、全体が置換になる構造があれば、設計の自由度が高まります。フェイステル（Feistel）構造がそれです。ブロックを左右の半分に分け、片方に、もう片方から計算した値を XOR で加えて、左右を入れ替えます。</p>

            <ContentBox type="definition" title="Definition 2.4-2 (フェイステル構造)">
                <p>長さ <InlineMath math="2w" /> のブロックを、左半分 <InlineMath math="L_0" /> と右半分 <InlineMath math="R_0" /> に分ける（各 <InlineMath math="w" /> ビット）。関数 <InlineMath math="f_1, \ldots, f_r : \{0, 1\}^w \to \{0, 1\}^w" /> に対して、<InlineMath math="i = 1, \ldots, r" /> で次の計算を行う。</p>
                <BlockMath math="\begin{aligned} L_i &= R_{i-1} \\ R_i &= L_{i-1} \oplus f_i(R_{i-1}) \end{aligned}" />
                <p>出力 <InlineMath math="(L_r, R_r)" /> を暗号文とする構造を、<InlineMath math="r" /> ラウンドの<b>フェイステル構造（Feistel network）</b>という。<InlineMath math="f_i" /> を<b>ラウンド関数</b>といい、鍵から作ったラウンド鍵で決まる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-2 (8 ビットの 2 ラウンドのフェイステル構造)">
                <p><InlineMath math="w = 4" /> とし、ラウンド関数を <InlineMath math="f_i(x) = S(x \oplus k_i)" />、ラウンド鍵を <InlineMath math="k_1 = 5" />、<InlineMath math="k_2 = 3" />（16 進数）とする。<InlineMath math="S" /> は、16 進数の 0 から F の 4 ビットの値を、次のように置き換える表である。</p>
                <BlockMath math="\begin{array}{c|cccccccccccccccc} x & 0 & 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 & 9 & A & B & C & D & E & F \\ \hline S(x) & C & 5 & 6 & B & 9 & 0 & A & D & 3 & E & F & 8 & 4 & 7 & 1 & 2 \end{array}" />
                <p>平文 <InlineMath math="(L_0, R_0) = (\mathrm{A}, 7)" /> を暗号化する。第 1 ラウンドは <InlineMath math="f_1(7) = S(7 \oplus 5) = S(2) = 6" /> なので、<InlineMath math="L_1 = 7" />、<InlineMath math="R_1 = \mathrm{A} \oplus 6 = \mathrm{C}" /> である。第 2 ラウンドは <InlineMath math="f_2(\mathrm{C}) = S(\mathrm{C} \oplus 3) = S(\mathrm{F}) = 2" /> なので、<InlineMath math="L_2 = \mathrm{C}" />、<InlineMath math="R_2 = 7 \oplus 2 = 5" /> で、暗号文は <InlineMath math="(\mathrm{C}, 5)" /> である。</p>
                <p className="mt-2">復号は、ラウンドを逆にたどる。<InlineMath math="R_1 = L_2 = \mathrm{C}" />、<InlineMath math="L_1 = R_2 \oplus f_2(R_1) = 5 \oplus 2 = 7" />、さらに <InlineMath math="R_0 = L_1 = 7" />、<InlineMath math="L_0 = R_1 \oplus f_1(R_0) = \mathrm{C} \oplus 6 = \mathrm{A}" /> となり、平文 <InlineMath math="(\mathrm{A}, 7)" /> に戻る。</p>
            </ContentBox>

            <Figure label="Figure 2.4-1" caption={<>フェイステル構造の 2 ラウンド。各ラウンドで、右半分をラウンド関数 <InlineMath math="f_i" /> に通し、左半分に XOR で加えたあと、左右を入れ替える。数値は Example 2.4-2 のもの（16 進数）である。</>}>
                <Fig2_4_1 />
            </Figure>

            <p className="leading-relaxed">Example 2.4-2 の復号が、暗号化とほとんど同じ形の計算になったことに気づいたでしょうか。これは偶然ではなく、フェイステル構造に共通の性質です。しかも、<InlineMath math="f_i" /> が逆をもつ必要はありません。この例の <InlineMath math="S" /> は、たまたま置換ですが、一般のラウンド関数には、そのような仮定が要りません。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (フェイステル構造は置換である)">
                <p>任意の関数 <InlineMath math="f_1, \ldots, f_r" /> に対して、フェイステル構造は、<InlineMath math="\{0, 1\}^{2w}" /> の置換である。逆置換は、<InlineMath math="(L_i, R_i)" /> から <InlineMath math="(L_{i-1}, R_{i-1})" /> を、</p>
                <BlockMath math="\begin{aligned} R_{i-1} &= L_i \\ L_{i-1} &= R_i \oplus f_i(L_i) \end{aligned}" />
                <p>で順に求める計算で得られる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>1 ラウンドの写像 <InlineMath math="\Phi_i(L, R) = (R,\ L \oplus f_i(R))" /> と、<InlineMath math="\Psi_i(L', R') = (R' \oplus f_i(L'),\ L')" /> を考える。</p>
                <BlockMath math="\begin{aligned} \Psi_i(\Phi_i(L, R)) &= \bigl( (L \oplus f_i(R)) \oplus f_i(R),\ R \bigr) = (L, R) \\ \Phi_i(\Psi_i(L', R')) &= \bigl( L',\ (R' \oplus f_i(L')) \oplus f_i(L') \bigr) \\ &= (L', R') \end{aligned}" />
                <p>なので、<InlineMath math="\Phi_i" /> は全単射で、<InlineMath math="\Psi_i" /> がその逆写像である。全体は <InlineMath math="\Phi_r \circ \cdots \circ \Phi_1" /> で、全単射の合成なので全単射であり、逆写像は <InlineMath math="\Psi_1 \circ \cdots \circ \Psi_r" /> である。これは主張の計算と一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果について、補足を述べます。</p>

            <ContentBox type="remark" title="DES と、ラウンド数の意味">
                <p>DES は、1970 年代に IBM で設計され、米国の標準になった、16 ラウンドのフェイステル構造です。ラウンド関数は、鍵と右半分から、置換表（S ボックス）などを使って計算します。鍵が 56 ビットしかないため、1990 年代後半には、専用の機械で全数探索ができるようになり、AES に置き換えられました。</p>
                <p className="mt-2">フェイステル構造のラウンド数については、ルビー（Luby）とラコフ（Rackoff）による理論的な結果があります。ラウンド関数が PRF ならば、3 ラウンドで PRP になります（1988 年）。実際の暗号が、それよりずっと多くのラウンドを使うのは、ラウンド関数が理想的な PRF ではないためです。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">SPN構造とAES</h2>

            <p className="leading-relaxed">もう 1 つの構造が、置換と混ぜ合わせの繰り返しで、置換—置換網（substitution-permutation network、SPN）とよばれます。シャノンが指摘した、安全な暗号の 2 つの原理、「混乱（confusion）」と「拡散（diffusion）」に、直接対応する設計です。鍵と暗号文の関係を複雑にするのが混乱、平文の 1 ビットの変化を、暗号文の多くのビットに広げるのが拡散です。</p>

            <ContentBox type="definition" title="Definition 2.4-3 (SPN 構造)">
                <p><b>SPN 構造（substitution-permutation network）</b>は、各ラウンドで次の 3 つを順に行う。</p>
                <p>(1) ラウンド鍵の加算：状態にラウンド鍵を XOR する。</p>
                <p>(2) 置換層：状態を小さな部分（4 ビットや 8 ビットなど）に分け、それぞれに、固定した置換（S ボックス）を適用する。</p>
                <p>(3) 拡散層：状態全体のビットを、固定した可逆な線形変換で混ぜ合わせる。</p>
                <p>最後のラウンドのあとに、もう一度ラウンド鍵を XOR する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 (8 ビットの SPN の 1 ラウンド)">
                <p>状態が 8 ビット、S ボックスが 4 ビットの表 <InlineMath math="S" />（Example 2.4-2 と同じ）、拡散層が、ビット列 <InlineMath math="b_0 b_1 \cdots b_7" /> を <InlineMath math="b_0 b_2 b_4 b_6 b_1 b_3 b_5 b_7" /> と並べ替える置換であるとする。状態 <InlineMath math="x = \mathrm{3C}" />、ラウンド鍵 <InlineMath math="k = \mathrm{5A}" /> で、1 ラウンドを計算する。</p>
                <BlockMath math="\begin{aligned} x \oplus k &= \mathrm{3C} \oplus \mathrm{5A} = \mathrm{66} \\ S \text{ を各 4 ビットに適用} &: S(6)\,S(6) = \mathrm{AA} = 10101010 \\ \text{ビットの並べ替え} &: 11110000 = \mathrm{F0} \end{aligned}" />
                <p>入力が 3C から F0 に変わった。S ボックスで、4 ビットごとの値が非線形に変わり、並べ替えで、上位と下位の 4 ビットが混ざる。この組を繰り返すと、入力の 1 ビットの変化が、全体に広がる。</p>
            </ContentBox>

            <p className="leading-relaxed">AES は、SPN 構造に、有限体 <InlineMath math="\mathbb{F}_{2^8}" /> の演算を取り入れた設計です。状態は、128 ビット、すなわち 16 バイトの配列で、各バイトを、<InlineMath math="\mathbb{F}_2" /> 上の多項式環 <InlineMath math="\mathbb{F}_2[x]/(x^8 + x^4 + x^3 + x + 1)" /> の元（次数 7 以下の多項式）とみなします。この多項式は、<InlineMath math="\mathbb{F}_2" /> 上既約であることが確かめられるので、この環は体 <InlineMath math="\mathbb{F}_{2^8}" /> になります。S ボックスの非線形部分は、「逆元をとる」操作です。</p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (逆元をとる写像)">
                <p>有限体 <InlineMath math="\mathbb{F}_{2^8}" /> で、写像 <InlineMath math="\iota(x) = x^{254}" /> は全単射で、<InlineMath math="x \ne 0" /> では逆元 <InlineMath math="x^{-1}" /> を、<InlineMath math="x = 0" /> では 0 を与える。<InlineMath math="\iota \circ \iota" /> は恒等写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \ne 0" /> のとき、<InlineMath math="\mathbb{F}_{2^8}^{\times}" /> は位数 255 の群なので、ラグランジュの定理から <InlineMath math="x^{255} = 1" /> で、<InlineMath math="x^{254} = x^{-1}" /> である。<InlineMath math="0^{254} = 0" /> である。したがって、<InlineMath math="\iota(\iota(x)) = (x^{-1})^{-1} = x" />（<InlineMath math="x \ne 0" />）、<InlineMath math="\iota(\iota(0)) = 0" /> となり、<InlineMath math="\iota \circ \iota" /> は恒等写像である。よって <InlineMath math="\iota" /> は全単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">AES の S ボックスは、この逆元の写像のあとに、<InlineMath math="\mathbb{F}_2" /> 上のアフィン変換を行うものです。逆元は、代数的に高い次数をもつ（<InlineMath math="x^{254}" />）ので、多項式の補間による攻撃などに強く、設計の中心になっています。具体的な逆元の計算を、1 つ確かめましょう。バイトは 16 進数で書き、0x53 は <InlineMath math="x^6 + x^4 + x + 1" /> を表します。</p>

            <ContentBox type="example" title="Example 2.4-4 (0x53 の逆元は 0xCA)">
                <p><InlineMath math="a = \mathrm{0x53} = x^6 + x^4 + x + 1" />、<InlineMath math="b = \mathrm{0xCA} = x^7 + x^6 + x^3 + x" /> とする。<InlineMath math="\mathbb{F}_2" /> 上で多項式の積をとると、</p>
                <BlockMath math="\begin{aligned} ab &= x^{13} + x^{12} + x^{11} + x^{10} + x^9 + x^8 \\ &\quad + x^6 + x^5 + x^4 + x^3 + x^2 + x \end{aligned}" />
                <p>である。これを <InlineMath math="m(x) = x^8 + x^4 + x^3 + x + 1" /> で割った余りを求める。<InlineMath math="x^5 m,\ x^4 m,\ x^3 m,\ x^2 m,\ m" /> を順に加える（係数は <InlineMath math="\mathbb{F}_2" /> なので、加えることと引くことは同じである）と、次数が下がっていく。</p>
                <BlockMath math="\begin{aligned} &+ x^5 m: \quad x^{12} + x^{11} + x^{10} + x^4 + x^3 + x^2 + x \\ &+ x^4 m: \quad x^{11} + x^{10} + x^8 + x^7 + x^5 + x^3 + x^2 + x \\ &+ x^3 m: \quad x^{10} + x^8 + x^6 + x^5 + x^4 + x^2 + x \\ &+ x^2 m: \quad x^8 + x^4 + x^3 + x \\ &+ m: \quad 1 \end{aligned}" />
                <p>したがって <InlineMath math="ab = 1" /> で、0xCA は 0x53 の逆元である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多重暗号化と中間一致攻撃</h2>

            <p className="leading-relaxed">DES の鍵が 56 ビットで短すぎるなら、2 回暗号化すれば、鍵が 112 ビット分の強さになるでしょうか。直感的には、そうなりそうです。しかし、次の攻撃を使うと、2 回の暗号化は、1 回の暗号化より、わずかしか強くないことが分かります。</p>

            <ContentBox type="proposition" title="Proposition 2.4-2 (中間一致攻撃)">
                <p>鍵長 <InlineMath math="\kappa" /> のブロック暗号 <InlineMath math="E" /> を、独立な 2 つの鍵 <InlineMath math="k_1, k_2" /> で 2 回暗号化する <InlineMath math="c = E_{k_2}(E_{k_1}(m))" /> に対して、平文と暗号文の対 <InlineMath math="(m, c)" /> が 1 組あれば、約 <InlineMath math="2^{\kappa + 1}" /> 回の暗号化と復号の計算と、<InlineMath math="2^{\kappa}" /> 個の値の記憶で、真の鍵の組 <InlineMath math="(k_1, k_2)" /> を含む候補の組が、すべて求まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>真の鍵 <InlineMath math="(k_1, k_2)" /> は、<InlineMath math="E_{k_1}(m) = D_{k_2}(c)" /> を満たす。次の手順で、この等式を満たす組をすべて求める。</p>
                <p className="mt-2">(1) すべての <InlineMath math="k_1' \in \{0, 1\}^{\kappa}" /> について <InlineMath math="E_{k_1'}(m)" /> を計算し、組 <InlineMath math="(E_{k_1'}(m), k_1')" /> を、第 1 成分で探せる表に記録する。これは <InlineMath math="2^\kappa" /> 回の暗号化と、<InlineMath math="2^\kappa" /> 個の記憶を使う。</p>
                <p>(2) すべての <InlineMath math="k_2' \in \{0, 1\}^{\kappa}" /> について <InlineMath math="D_{k_2'}(c)" /> を計算し、それが表の第 1 成分にあれば、対応する <InlineMath math="k_1'" /> と組にして、候補とする。これは <InlineMath math="2^\kappa" /> 回の復号を使う。</p>
                <p className="mt-2">真の鍵は、等式を満たすので、候補に入る。合計の計算は <InlineMath math="2^{\kappa+1}" /> 回である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 2.4-5 (二重 DES と三重 DES)">
                <p>DES（<InlineMath math="\kappa = 56" />、<InlineMath math="b = 64" />）を 2 回使う二重 DES を、全数探索すると、鍵の組が <InlineMath math="2^{112}" /> 通りあるように見える。しかし、Proposition 2.4-2 の中間一致攻撃では、約 <InlineMath math="2^{57}" /> 回の計算で候補が得られる。これは、1 回の DES を全数探索する <InlineMath math="2^{56}" /> 回の、ちょうど 2 倍である。</p>
                <p className="mt-2">候補には、偽の組も含まれる。ランダムな偽の組が等式を満たす確率を <InlineMath math="2^{-64}" /> とみなすと、偽の候補の個数は約 <InlineMath math="2^{112}/2^{64} = 2^{48}" /> 個で、さらに 1、2 組の平文と暗号文の対で、絞り込める。この理由から、実際には、DES を 3 回使う三重 DES（3DES）が使われた。3 つの異なる鍵を使うと、中間一致攻撃でも、約 <InlineMath math="2^{112}" /> 回の計算が必要である。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="AES が選ばれた理由">
                <p>AES は、1997 年に始まった NIST の公募で選ばれ、2001 年に標準になりました。ベルギーの 2 人の暗号学者ダーメン（Daemen）とライメン（Rijmen）が設計した、Rijndael が原型です。ブロック長が 128 ビットで、鍵長を 128 ビット以上にできるので、全数探索や、前節の置換補題の限界（ブロック長 64 ビットの問題）を、避けられます。</p>
                <p className="mt-2">AES が PRP であることは、証明されていません。安全性の根拠は、公開の場で長年にわたって攻撃が試みられても、全数探索より本質的に速い攻撃が見つかっていない、という経験的な事実です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ブロック暗号を、フェイステル構造と SPN 構造の 2 つで構成する方法と、二重の暗号化への中間一致攻撃を学びました。ブロック暗号は、固定長のブロックしか扱えません。長い平文を安全に暗号化するには、ブロック暗号を繰り返し使う方法が必要で、これが次の節 §2.5 の動作モードです。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ブロック暗号は、鍵ごとにブロックの置換を与える関数（Definition 2.4-1）。</li>
                    <li>フェイステル構造は、ラウンド関数が置換でなくても全体が置換であり、復号は同じ構造をたどる（Definition 2.4-2、Theorem 2.4-1）。</li>
                    <li>SPN 構造は、鍵の加算、S ボックス、拡散層の繰り返し。AES の S ボックスは <InlineMath math="\mathbb{F}_{2^8}" /> の逆元に基づく（Definition 2.4-3、Proposition 2.4-1）。</li>
                    <li>二重暗号化は、中間一致攻撃で、約 <InlineMath math="2^{\kappa+1}" /> 回の計算で破れる（Proposition 2.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
