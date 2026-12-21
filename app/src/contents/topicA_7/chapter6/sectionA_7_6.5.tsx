import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CommitmentSchemes() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">遠く離れた 2 人が、電話でコイン投げをするには、どうすればよいでしょうか。一方が「表」か「裏」かを宣言し、他方がコインを投げて結果を伝えるのでは、投げる側が嘘をつけます。そこで、先に宣言の「封筒」を渡し、後で開く方法が考えられます。封筒の中身は、渡した時点では見えず、後で、中身を変えられないことが要ります。この封筒に当たる暗号の道具が、コミットメント（commitment）です。</p>

            <p className="leading-relaxed">この節では、コミットメントスキームを定義し、「秘匿性」と「束縛性」の 2 つの性質を、同時に完全には満たせないことを証明します。そのうえで、離散対数問題に基づく、ペダーセンのコミットメントを調べます。これは、秘匿性が完全で、加法準同型性をもつ、実用的な方式です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コミットメントの定義</h2>

            <ContentBox type="definition" title="Definition 6.5-1 (コミットメントスキーム)">
                <p><b>コミットメントスキーム（commitment scheme）</b>は、次の 2 段階のプロトコルである。</p>
                <p>(1) <b>コミット</b>：送信者は、値 <InlineMath math="m" /> と乱数 <InlineMath math="r" /> から、<InlineMath math="c = \mathrm{Com}(m; r)" /> を計算して、受信者に送る。</p>
                <p>(2) <b>オープン</b>：送信者は、<InlineMath math="(m, r)" /> を送る。受信者は、<InlineMath math="c = \mathrm{Com}(m; r)" /> かどうかを確かめる。</p>
                <p>次の 2 つの性質を要求する。</p>
                <p>(i) <b>秘匿性（hiding）</b>：<InlineMath math="c" /> からは、<InlineMath math="m" /> が分からない。</p>
                <p>(ii) <b>束縛性（binding）</b>：送信者は、1 つの <InlineMath math="c" /> を、2 つの異なる値 <InlineMath math="m \ne m'" /> に対して、オープンできない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-1 (ハッシュによるコミットと電話でのコイン投げ)">
                <p>ハッシュ関数 <InlineMath math="H" /> を使って、<InlineMath math="\mathrm{Com}(m; r) = H(m \| r)" /> と定める。電話でのコイン投げは、次の手順で行う。</p>
                <p className="mt-2">アリスは、コインの結果の予想（表なら 0、裏なら 1）として、ビット <InlineMath math="m" /> を決め、<InlineMath math="c = H(m \| r)" /> をボブに伝える。ボブは、コインを投げて、結果 <InlineMath math="b" /> をアリスに伝える。アリスが <InlineMath math="(m, r)" /> を明かし、ボブが <InlineMath math="c = H(m \| r)" /> を確かめる。<InlineMath math="m = b" /> ならアリスの勝ちである。</p>
                <p className="mt-2"><InlineMath math="H" /> が一方向で、衝突困難なら、ボブは、<InlineMath math="c" /> から <InlineMath math="m" /> を知れず（秘匿性）、アリスは、後から <InlineMath math="m" /> を変えられない（束縛性）。</p>
            </ContentBox>

            <p className="leading-relaxed">秘匿性も束縛性も、どちらも、「どんな攻撃者に対しても」満たしてほしいところです。しかし、それは不可能です。2 つの性質のうち、少なくとも一方は、計算量の仮定に頼らざるをえません。</p>

            <ContentBox type="proposition" title="Proposition 6.5-1 (秘匿性と束縛性のトレードオフ)">
                <p>秘匿性と束縛性を、どちらも、計算量に頼らず（攻撃者の計算能力に制限がなくても）、完全に満たすコミットメントスキームは、存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>秘匿性が完全であるとする。2 つの値 <InlineMath math="m_0 \ne m_1" /> について、<InlineMath math="c = \mathrm{Com}(m_0; r)" /> の分布は、<InlineMath math="\mathrm{Com}(m_1; r')" /> の分布と、一致する。したがって、<InlineMath math="c" /> が、<InlineMath math="m_0" /> のコミットとして、確率 0 でない値なら、<InlineMath math="m_1" /> のコミットとしても、確率 0 でない値である。つまり、<InlineMath math="\mathrm{Com}(m_1; r') = c" /> となる <InlineMath math="r'" /> が存在する。</p>
                <p className="mt-2">計算能力に制限のない送信者は、<InlineMath math="c" /> から、そのような <InlineMath math="r'" /> を、全探索で見つけて、<InlineMath math="c" /> を <InlineMath math="(m_0, r)" /> にも <InlineMath math="(m_1, r')" /> にもオープンできる。これは、束縛性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.5-2 (完全に秘匿だが束縛性のない方式)">
                <p>1 ビットの値 <InlineMath math="b" /> を、一様なビット <InlineMath math="r" /> と XOR して、<InlineMath math="c = b \oplus r" /> とする。<InlineMath math="r" /> は一様なので、<InlineMath math="c" /> も一様で、<InlineMath math="b" /> とは独立である。この方式は、完全に秘匿である。</p>
                <p className="mt-2">しかし、束縛性がない。<InlineMath math="c = 1" /> をコミットした送信者は、<InlineMath math="(b, r) = (0, 1)" /> と <InlineMath math="(1, 0)" /> の、どちらでもオープンできる（<InlineMath math="0 \oplus 1 = 1 \oplus 0 = 1" />）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ペダーセンのコミットメント</h2>

            <p className="leading-relaxed">ハッシュによるコミットは、計算量的に秘匿で、計算量的に束縛的です。一方、完全な秘匿性が欲しい場合は、離散対数問題を使う、ペダーセンのコミットメントが標準的です。</p>

            <ContentBox type="definition" title="Definition 6.5-2 (ペダーセンのコミットメント)">
                <p><InlineMath math="G" /> を、位数 <InlineMath math="q" />（素数）の巡回群とし、<InlineMath math="g, h \in G" /> を、単位元でない元とする（<InlineMath math="\log_g h" /> は、誰も知らないとする）。<b>ペダーセンのコミットメント</b>は、<InlineMath math="m, r \in \mathbb{Z}_q" /> に対して</p>
                <BlockMath math="\mathrm{Com}(m; r) = g^m h^r" />
                <p>と定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-3 (小さな群での計算)">
                <p><InlineMath math="p = 23" />、<InlineMath math="q = 11" />、<InlineMath math="g = 4" />、<InlineMath math="h = 18" /> とする。<InlineMath math="m = 5" />、<InlineMath math="r = 7" /> のコミットメントは、</p>
                <BlockMath math="\mathrm{Com}(5; 7) = 4^5 \cdot 18^7 \bmod 23 = 12 \cdot 6 \bmod 23 = 3" />
                <p>である（<InlineMath math="4^5 = 1024 \equiv 12" />、<InlineMath math="18^7 \equiv 6 \pmod{23}" />）。</p>
            </ContentBox>

            <p className="leading-relaxed">このコミットメントの 3 つの性質を示します。秘匿性は、ワンタイムパッドと同様の、情報理論的な議論で、束縛性は、離散対数問題への帰着で、示されます。</p>

            <ContentBox type="theorem" title="Theorem 6.5-1 (ペダーセンのコミットメントの性質)">
                <p>ペダーセンのコミットメントは、次の性質をもつ。</p>
                <p>(1) 完全に秘匿である。</p>
                <p>(2) 離散対数問題が困難ならば、計算量的に束縛的である。</p>
                <p>(3) 加法準同型である：<InlineMath math="\mathrm{Com}(m_1; r_1) \cdot \mathrm{Com}(m_2; r_2) = \mathrm{Com}(m_1 + m_2;\ r_1 + r_2)" />。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="h" /> は、単位元でなく、素数位数の群の元なので、<InlineMath math="G" /> の生成元である。<InlineMath math="r" /> が一様なら、<InlineMath math="h^r" /> は <InlineMath math="G" /> の一様な元で、<InlineMath math="g^m h^r" /> も、<InlineMath math="m" /> によらず、一様な元である。したがって、<InlineMath math="c" /> の分布は、<InlineMath math="m" /> に依存しない。</p>
                <p className="mt-2">(2) 同じ <InlineMath math="c" /> に対する、2 通りのオープン <InlineMath math="(m, r) \ne (m', r')" /> から、<InlineMath math="g^m h^r = g^{m'} h^{r'}" /> で、<InlineMath math="g^{m - m'} = h^{r' - r}" /> である。<InlineMath math="m = m'" /> なら <InlineMath math="h^{r' - r} = 1" /> から <InlineMath math="r = r'" /> となり、仮定に反するので、<InlineMath math="m \ne m'" /> である。このとき <InlineMath math="r' \ne r" /> でもあり、</p>
                <BlockMath math="\log_g h = (m - m')(r' - r)^{-1} \bmod q" />
                <p>が求まる。したがって、束縛性を破る攻撃者から、離散対数問題を解く攻撃者が作れる。</p>
                <p className="mt-2">(3) <InlineMath math="g^{m_1} h^{r_1} \cdot g^{m_2} h^{r_2} = g^{m_1 + m_2} h^{r_1 + r_2}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を、前の例の群で確かめます。さらに、<InlineMath math="\log_g h" /> を知っている人が、コミットメントを、別の値にオープンできることも見ます。これが、<InlineMath math="\log_g h" /> を秘密にしておくべき理由です。</p>

            <ContentBox type="example" title="Example 6.5-4 (準同型性と、トラップドア)">
                <p>準同型性：<InlineMath math="\mathrm{Com}(5; 7) = 3" />、<InlineMath math="\mathrm{Com}(2; 3) = 4^2 \cdot 18^3 \bmod 23 = 1" /> で、積は <InlineMath math="3 \cdot 1 = 3" /> である。一方、<InlineMath math="\mathrm{Com}(7; 10) = 4^7 \cdot 18^{10} \bmod 23 = 3" /> となり、一致する。</p>
                <p className="mt-2">トラップドア：<InlineMath math="h = 18 = 4^3" /> なので、<InlineMath math="\log_g h = 3" /> である。これを知っていれば、<InlineMath math="\mathrm{Com}(m; r) = g^{m + 3r}" /> と書ける。<InlineMath math="\mathrm{Com}(5; 7) = g^{26} = g^4 = 3" /> を、<InlineMath math="m' = 2" /> にもオープンしたい。<InlineMath math="2 + 3r' \equiv 26 \equiv 4 \pmod{11}" /> から <InlineMath math="3r' \equiv 2" />、<InlineMath math="r' = 8" /> となる。実際、<InlineMath math="\mathrm{Com}(2; 8) = g^{2 + 24} = g^{26} = 3" /> で、同じコミットメントが、別の値にオープンされた。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="ペダーセンのコミットメントの応用">
                <p>ペダーセンのコミットメントは、準同型性をもつので、値を明かさずに、和の関係を示せます。入札では、入札額をコミットしておき、締め切り後にオープンして、公平性を保ちます。電子投票では、各票をコミットして集計し、集計値だけをオープンします。また、「値が一定の範囲にある」ことを、値を明かさずに示す範囲証明（range proof）でも、基本の部品になります。</p>
                <p className="mt-2">ただし、安全のために、<InlineMath math="g" /> と <InlineMath math="h" /> を、<InlineMath math="\log_g h" /> が誰にも分からないように選ぶ必要があります。たとえば、<InlineMath math="h" /> を、ハッシュ値から群の元を作る方法で決めると、トラップドアが存在しないことを、示せます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、暗号プロトコルの章は終わりです。コミットメントは、ゼロ知識証明（§6.2、§6.3）や、秘密分散（§6.4）と組み合わせて使われます。次の章では、量子計算機に対しても安全な、格子にもとづく暗号を扱います。</p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>コミットメントは、コミットとオープンの 2 段階で、秘匿性と束縛性をもつ（Definition 6.5-1）。</li>
                    <li>秘匿性と束縛性を、どちらも完全には満たせない（Proposition 6.5-1）。</li>
                    <li>ペダーセンのコミットメント <InlineMath math="g^m h^r" /> は、完全に秘匿で、離散対数問題が困難なら計算量的に束縛的で、加法準同型である（Theorem 6.5-1）。</li>
                    <li><InlineMath math="\log_g h" /> を知っていると、コミットメントを別の値にオープンできる（Example 6.5-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
