import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DigitalSignatureDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">MAC は、共有した秘密の鍵をもつ 2 人の間で、メッセージの完全性を保証するものでした。しかし、MAC には、2 つの限界があります。第 1 に、検証者も、同じ鍵を持つので、タグを作ることができます。したがって、第三者に対して、「このメッセージは、確かにあの人が作った」と証明できません。第 2 に、通信する相手ごとに、鍵を共有する必要があります。</p>

            <p className="leading-relaxed">この 2 つを解決するのが、デジタル署名（digital signature）です。署名者は、秘密の署名鍵で署名を作り、誰でも、公開された検証鍵で、署名を検証できます。公開鍵暗号の「鍵を分ける」発想を、完全性の保証に応用したものです。この節では、署名方式と、その安全性の定義を与え、最も素朴な RSA 署名の弱点と、ハッシュ関数の一方向性だけから作れる、1 回限りの署名を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">署名方式と偽造不可能性</h2>

            <ContentBox type="definition" title="Definition 5.1-1 (署名方式)">
                <p><b>署名方式（signature scheme）</b>は、次の 3 つの PPT のアルゴリズムの組 <InlineMath math="\Pi = (\mathrm{Gen}, \mathrm{Sign}, \mathrm{Vrfy})" /> である。</p>
                <p>(1) 鍵生成 <InlineMath math="\mathrm{Gen}(1^n)" />：検証鍵 <InlineMath math="\mathit{pk}" /> と署名鍵 <InlineMath math="\mathit{sk}" /> の組を出力する。</p>
                <p>(2) 署名 <InlineMath math="\mathrm{Sign}_{\mathit{sk}}(m)" />：署名鍵と文書 <InlineMath math="m" /> から、署名 <InlineMath math="\sigma" /> を出力する。</p>
                <p>(3) 検証 <InlineMath math="\mathrm{Vrfy}_{\mathit{pk}}(m, \sigma)" />：検証鍵、文書、署名から、受理（1）か棄却（0）を出力する。</p>
                <p><b>正確性</b>として、すべての鍵の組と文書 <InlineMath math="m" /> について、</p>
                <BlockMath math="\mathrm{Vrfy}_{\mathit{pk}}\bigl(m, \mathrm{Sign}_{\mathit{sk}}(m)\bigr) = 1" />
                <p>が成り立つことを要求する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (パディングなしの RSA 署名)">
                <p>RSA 暗号の鍵を使って、署名を <InlineMath math="\sigma = m^d \bmod N" />（秘密指数 <InlineMath math="d" /> を使う）、検証を <InlineMath math="\sigma^e \equiv m \pmod N" /> の確認とする。<InlineMath math="N = 3233" />、<InlineMath math="e = 17" />、<InlineMath math="d = 2753" /> で、文書 <InlineMath math="m = 100" /> に署名すると、<InlineMath math="\sigma = 100^{2753} \bmod 3233 = 1391" /> である。検証では、<InlineMath math="1391^{17} \bmod 3233 = 100" /> となり、<InlineMath math="m" /> に一致するので、受理される。</p>
            </ContentBox>

            <p className="leading-relaxed">では、署名が「安全」であるとは、何を意味するのでしょうか。MAC のときと同様に、攻撃者が、好きな文書の署名を、署名者に作ってもらえる状況（選択文書攻撃）で、まだ署名されていない文書の、有効な署名を作れないことです。</p>

            <ContentBox type="definition" title="Definition 5.1-2 (存在的偽造不可能性)">
                <p>署名方式 <InlineMath math="\Pi" /> と攻撃者 <InlineMath math="\mathcal{A}" /> に対する実験 <InlineMath math="\mathrm{Sig\text{-}forge}_{\mathcal{A}, \Pi}(n)" /> を、次で定める。</p>
                <p>(1) <InlineMath math="(\mathit{pk}, \mathit{sk}) \leftarrow \mathrm{Gen}(1^n)" /> を生成し、<InlineMath math="\mathit{pk}" /> を <InlineMath math="\mathcal{A}" /> に渡す。</p>
                <p>(2) <InlineMath math="\mathcal{A}" /> は、署名オラクル <InlineMath math="\mathrm{Sign}_{\mathit{sk}}(\cdot)" /> を何度でも呼べる状態で、組 <InlineMath math="(m, \sigma)" /> を出力する。問い合わせた文書の集合を <InlineMath math="\mathcal{Q}" /> とする。</p>
                <p>(3) <InlineMath math="\mathrm{Vrfy}_{\mathit{pk}}(m, \sigma) = 1" /> かつ <InlineMath math="m \notin \mathcal{Q}" /> のとき、実験の出力を 1 とする。</p>
                <p>すべての PPT の攻撃者について、出力が 1 になる確率が無視できるとき、<InlineMath math="\Pi" /> は<b>選択文書攻撃のもとで存在的偽造不可能</b>であるという。</p>
            </ContentBox>

            <p className="leading-relaxed">「存在的」とは、攻撃者が、偽造する文書を選べなくてもよい、という意味です。意味のない文書でも、有効な署名が付いた組を 1 つ作れれば、攻撃者の勝ちです。この厳しい基準を、パディングなしの RSA 署名は、満たしません。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (パディングなしの RSA 署名の偽造)">
                <p>パディングなしの RSA 署名は、存在的偽造が可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>署名オラクルを使わない偽造：攻撃者は、先に <InlineMath math="\sigma \in \mathbb{Z}_N^{\times}" /> を選び、<InlineMath math="m = \sigma^e \bmod N" /> とする。すると、<InlineMath math="\sigma^e \equiv m" /> なので、<InlineMath math="(m, \sigma)" /> は検証に通る。</p>
                <p className="mt-2">署名オラクルを使う偽造：署名の積は、文書の積の署名である。実際、<InlineMath math="\sigma_1 = m_1^d" />、<InlineMath math="\sigma_2 = m_2^d" /> から、<InlineMath math="\sigma_1 \sigma_2 = (m_1 m_2)^d" /> が成り立つ。したがって、攻撃者は、2 つの文書 <InlineMath math="m_1, m_2" /> の署名をオラクルから得て、まだ署名されていない <InlineMath math="m_1 m_2 \bmod N" /> の署名を作れる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">1 つ目の偽造を、Example 5.1-1 の鍵で実行してみます。得られる文書は、攻撃者が選べないランダムな値ですが、定義の上では、これで十分です。</p>

            <ContentBox type="example" title="Example 5.1-2 (署名を先に選ぶ偽造)">
                <p>Example 5.1-1 の鍵で、攻撃者が <InlineMath math="\sigma = 123" /> を選ぶ。<InlineMath math="m = 123^{17} \bmod 3233 = 855" /> を計算する。</p>
                <p className="mt-2">秘密鍵をもたないのに、<InlineMath math="(855, 123)" /> は、有効な組である。確かに、本物の署名は <InlineMath math="855^{2753} \bmod 3233 = 123" /> となり、一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">この欠陥を防ぐには、文書にハッシュ関数をかけてから署名します。これは §5.2 で扱います。その前に、RSA や離散対数のような、数論的な仮定を使わず、ハッシュ関数のような一方向性関数だけから作れる署名を見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一回署名</h2>

            <p className="leading-relaxed">一回署名（one-time signature）は、1 組の鍵で、1 つの文書にしか署名できない方式です。2 つ以上の文書に署名すると、偽造が可能になりますが、1 回だけなら安全です。代表的なランポート署名（Lamport signature）は、一方向性関数 <InlineMath math="f" /> だけを使います。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (ランポート署名)">
                <p><InlineMath math="f" /> を一方向性関数とする。<InlineMath math="n" /> ビットの文書に対する署名方式を、次のように構成する。</p>
                <p>(1) 鍵生成：一様な <InlineMath math="x_{i,0}, x_{i,1}" />（<InlineMath math="i = 1, \ldots, n" />）を選ぶ。署名鍵を <InlineMath math="\{x_{i,b}\}" />、検証鍵を <InlineMath math="y_{i,b} = f(x_{i,b})" /> の全体とする。</p>
                <p>(2) 署名：文書 <InlineMath math="m = m_1 \cdots m_n" /> に対して、署名を <InlineMath math="\sigma = (x_{1,m_1}, \ldots, x_{n,m_n})" /> とする。</p>
                <p>(3) 検証：すべての <InlineMath math="i" /> について、<InlineMath math="f(\sigma_i) = y_{i,m_i}" /> を確認する。</p>
                <p>このとき、この方式は、1 回の署名に対して、偽造不可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>1 つの文書 <InlineMath math="m" /> の署名を見た攻撃者が、別の文書 <InlineMath math="m' \ne m" /> の署名 <InlineMath math="\sigma'" /> を、確率 <InlineMath math="\varepsilon" /> で偽造するとする。ある位置 <InlineMath math="i" /> で <InlineMath math="m_i \ne m'_i" /> となる。この位置では、署名者が公開したのは <InlineMath math="x_{i, m_i}" /> だけで、検証に通る <InlineMath math="\sigma'_i" /> は、<InlineMath math="y_{i, m'_i}" /> の原像である。<InlineMath math="x_{i, m'_i}" /> は、攻撃者が見ていない値である。</p>
                <p className="mt-2">一方向性関数 <InlineMath math="f" /> を破る攻撃者 <InlineMath math="\mathcal{B}" /> を作る。<InlineMath math="\mathcal{B}" /> は、チャレンジ <InlineMath math="y = f(x)" /> を受け取り、位置と値 <InlineMath math="(i^*, b^*)" /> を一様に選んで、<InlineMath math="y_{i^*, b^*} = y" /> とする。他の <InlineMath math="x_{i,b}" /> は、自分で選んで <InlineMath math="y_{i,b}" /> を計算する。攻撃者が問い合わせる文書 <InlineMath math="m" /> について、<InlineMath math="m_{i^*} \ne b^*" /> なら、必要な署名を（<InlineMath math="x_{i^*, b^*}" /> を使わずに）作れる。そうでなければ、中止する。</p>
                <p className="mt-2">攻撃者が偽造に成功したとき、<InlineMath math="m_i \ne m'_i" /> となる位置 <InlineMath math="i" /> を 1 つ決められる。そして、<InlineMath math="(i^*, b^*) = (i, m'_i)" /> と選んである確率は、<InlineMath math="1/(2n)" /> である。このとき、問い合わせは中止にならず、偽造された署名の第 <InlineMath math="i" /> 成分は、<InlineMath math="y" /> の原像である。したがって、<InlineMath math="\mathcal{B}" /> の成功確率は <InlineMath math="\varepsilon / (2n)" /> 以上である。<InlineMath math="f" /> が一方向性なので、これは無視できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ランポート署名の手順を、3 ビットの小さな文書で、具体的に追ってみます。</p>

            <ContentBox type="example" title="Example 5.1-3 (3 ビットの文書のランポート署名)">
                <p><InlineMath math="n = 3" /> とする。署名鍵は、6 個の値 <InlineMath math="x_{1,0}, x_{1,1}, x_{2,0}, x_{2,1}, x_{3,0}, x_{3,1}" />、検証鍵は、そのそれぞれに <InlineMath math="f" /> を施した 6 個の値 <InlineMath math="y_{i,b} = f(x_{i,b})" /> である。</p>
                <p className="mt-2">文書 <InlineMath math="m = 101" /> に署名する。署名は <InlineMath math="\sigma = (x_{1,1}, x_{2,0}, x_{3,1})" /> で、この 3 個だけが公開される。残りの <InlineMath math="x_{1,0}, x_{2,1}, x_{3,0}" /> は、秘密のままである。</p>
                <p className="mt-2">検証者は、<InlineMath math="f(x_{1,1}) = y_{1,1}" />、<InlineMath math="f(x_{2,0}) = y_{2,0}" />、<InlineMath math="f(x_{3,1}) = y_{3,1}" /> の 3 つを確かめる。別の文書 <InlineMath math="111" /> の署名には、<InlineMath math="x_{2,1}" /> が必要だが、これは公開されていないので、作れない。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="署名の否認不可能性と、一回署名の限界">
                <p>署名は、MAC と違って、検証鍵を公開できます。誰でも検証できるので、署名者は、「私は署名していない」と、後から言い逃れることができません。この性質を、否認不可能性（non-repudiation）といいます。MAC では、検証者も同じ鍵でタグを作れるので、第三者に対して、署名者が作ったことを証明できません。</p>
                <p className="mt-2">ランポート署名は、署名が長い（<InlineMath math="n" /> 個の値）のと、1 組の鍵で 1 回しか使えない、という限界があります。2 回署名すると、公開される <InlineMath math="x_{i,b}" /> が増えて、偽造できるようになります。この限界を、木構造で回避する方式（マークル署名）が、耐量子署名として注目されています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、署名方式と、存在的偽造不可能性を定義し、パディングなしの RSA 署名が偽造されることと、ランポート署名を見ました。次の節では、任意の長さの文書に署名するための、ハッシュ署名のパラダイムを扱います。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>署名方式は、鍵生成、署名、検証の三つ組で、誰でも公開鍵で検証できる（Definition 5.1-1）。</li>
                    <li>存在的偽造不可能性は、選択文書攻撃のもとで、新しい文書の有効な署名を作れないことである（Definition 5.1-2）。</li>
                    <li>パディングなしの RSA 署名は、署名を先に選ぶこと、署名の積をとることで偽造できる（Proposition 5.1-1）。</li>
                    <li>ランポート署名は、一方向性関数だけから、1 回限りの署名を作る（Theorem 5.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
